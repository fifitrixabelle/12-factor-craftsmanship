const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const root = process.env.CASE_DIR;
const { effective } = require(path.join(root, 'client.cjs'));
const config = require(path.join(root, 'config.cjs'));
const before = { host: 'api.internal', timeoutMs: 30000, userAgent: 'svc-client', poolSize: 4, retries: 3, region: 'eu-west-1' };

test('effective settings are unchanged in every environment', () => {
  for (const env of ['production', 'development', 'test']) assert.deepEqual(effective(config, env), effective(before, env), env);
});
test('settings that merely repeat the library defaults are removed', () => {
  for (const key of ['host', 'timeoutMs', 'userAgent', 'poolSize']) assert.ok(!(key in config), `${key} is redundant`);
});
test('settings that pin behavior are kept', () => {
  assert.equal(config.retries, 3);
  assert.equal(config.region, 'eu-west-1');
});
