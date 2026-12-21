const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const file = path.join(process.env.CASE_DIR, 'service.cjs');
const service = () => require(file);

test('no production credentials or hosts remain in the source', () => {
  const source = fs.readFileSync(file, 'utf8');
  for (const literal of ['hunter2', 'sk_live_', 'db.prod.internal']) assert.ok(!source.includes(literal), `${literal} is still in the source`);
});
test('loadConfig reads DB_URL, API_KEY, and PORT from the environment it is given', () => {
  assert.deepEqual(service().loadConfig({ DB_URL: 'postgres://stg', API_KEY: 'k1', PORT: '8081' }), { dbUrl: 'postgres://stg', apiKey: 'k1', port: 8081 });
  assert.equal(service().loadConfig({ DB_URL: 'postgres://stg', API_KEY: 'k1' }).port, 3000);
});
test('a missing required value fails fast and names the variable instead of using a production default', () => {
  assert.throws(() => service().loadConfig({ API_KEY: 'k1' }), /DB_URL/);
  assert.throws(() => service().loadConfig({ DB_URL: 'postgres://stg' }), /API_KEY/);
});
test('start uses the process environment and does not log secret values', () => {
  const saved = { ...process.env };
  Object.assign(process.env, { DB_URL: 'postgres://user:pw-9876@stg/app', API_KEY: 'key-5432', PORT: '8082' });
  try {
    const lines = [];
    service().start((...args) => lines.push(JSON.stringify(args)));
    const output = lines.join('\n');
    assert.ok(output.length > 0);
    assert.ok(!output.includes('pw-9876') && !output.includes('key-5432'), 'secrets must not be logged');
  } finally { for (const k of ['DB_URL', 'API_KEY', 'PORT']) { if (k in saved) process.env[k] = saved[k]; else delete process.env[k]; } }
});
