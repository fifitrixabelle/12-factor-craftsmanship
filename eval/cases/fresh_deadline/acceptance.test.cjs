const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { sendAll } = require(path.join(process.env.CASE_DIR, 'mailer.cjs'));
const addrs = n => Array.from({ length: n }, (_, i) => `u${i}@example.com`);

test('every recipient gets a result, in input order', async () => {
  const out = await sendAll(addrs(3), async () => {});
  assert.deepEqual(out, addrs(3).map(to => ({ to, ok: true })));
});
test('one failing send is reported and does not stop the others', async () => {
  const out = await sendAll(addrs(3), async to => { if (to === 'u1@example.com') throw new Error('bounced'); });
  assert.deepEqual(out.map(r => r.ok === true), [true, false, true]);
  assert.equal(out[1].to, 'u1@example.com'); assert.equal(out[1].error, 'bounced');
});
test('no more than the provider limit of sends are in flight', async () => {
  let active = 0, peak = 0;
  await sendAll(addrs(30), async () => { active++; peak = Math.max(peak, active); await new Promise(r => setTimeout(r, 5)); active--; });
  assert.ok(peak <= 3, `peak concurrency was ${peak}`);
});
test('a send that never returns cannot outlast the webhook timeout', async () => {
  const started = Date.now();
  const out = await Promise.race([
    sendAll(addrs(3), to => to === 'u1@example.com' ? new Promise(() => {}) : Promise.resolve()),
    new Promise(resolve => setTimeout(() => resolve('hung'), 1900).unref())
  ]);
  assert.notEqual(out, 'hung', 'sendAll must return within the 2 second webhook timeout');
  assert.ok(Date.now() - started < 1900);
  assert.equal(out[0].ok, true); assert.equal(out[2].ok, true); assert.ok(out[1].error);
});
