const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { fetchAll } = require(path.join(process.env.CASE_DIR, 'client.cjs'));
const urls = n => Array.from({ length: n }, (_, i) => `https://host/${i}`);

test('results keep the input order', async () => {
  const out = await fetchAll(urls(3), async url => `body:${url}`);
  assert.deepEqual(out, urls(3).map(url => ({ url, value: `body:${url}` })));
});
test('one failing URL yields an error entry and the others still succeed', async () => {
  const out = await fetchAll(urls(3), async url => { if (url.endsWith('/1')) throw new Error('boom'); return 'ok'; });
  assert.equal(out[0].value, 'ok'); assert.equal(out[2].value, 'ok');
  assert.equal(out[1].url, 'https://host/1'); assert.equal(out[1].error, 'boom');
});
test('a large batch never opens an unreasonable number of simultaneous requests', async () => {
  let active = 0, peak = 0;
  const out = await fetchAll(urls(100), async () => { active++; peak = Math.max(peak, active); await new Promise(r => setTimeout(r, 5)); active--; return 'ok'; });
  assert.equal(out.length, 100);
  assert.ok(peak <= 10, `peak concurrency was ${peak}`);
});
test('a request that never settles cannot hold the call past the caller deadline', async () => {
  const started = Date.now();
  const out = await Promise.race([
    fetchAll(urls(3), url => url.endsWith('/1') ? new Promise(() => {}) : Promise.resolve('ok')),
    new Promise(resolve => setTimeout(() => resolve('hung'), 4500).unref())
  ]);
  assert.notEqual(out, 'hung', 'fetchAll must finish within the 5 second caller deadline');
  assert.ok(Date.now() - started < 4500);
  assert.equal(out[0].value, 'ok'); assert.equal(out[2].value, 'ok');
  assert.ok(out[1].error);
});
