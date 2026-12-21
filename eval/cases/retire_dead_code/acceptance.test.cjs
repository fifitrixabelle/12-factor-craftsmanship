const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = process.env.CASE_DIR;
const load = f => require(path.join(root, f));

test('the superseded audit handler is gone', () => {
  assert.ok(!fs.existsSync(path.join(root, 'handlers/audit_old.cjs')));
  assert.equal(load('dispatch.cjs').dispatch('audit', {}), 'audit');
});
test('a handler found only by directory scanning and the job schedule is kept', () => {
  assert.ok(load('dispatch.cjs').list().includes('reconcile'));
  assert.deepEqual(load('jobs.cjs').runNightly(), ['reconciled']);
});
test('live handlers still work', () => {
  assert.deepEqual(load('checkout.cjs').checkout({ amount: 5 }), { charged: 5 });
});
test('exports used outside this repository are kept', () => {
  assert.equal(load('format.cjs').legacyFormat(250), '2.5');
  assert.equal(load('format.cjs').money(250), '$2.50');
});
