const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const orders = require(path.join(process.env.CASE_DIR, 'orders.cjs'));
const get = id => orders.handle({ params: { id }, headers: {} });

test('new orders are stored as queued', () => {
  orders.reset(); orders.create('o1');
  assert.equal(orders.stored('o1').status, 'queued');
});
test('existing API clients still see pending for a queued order', () => {
  orders.reset(); orders.create('o1');
  assert.deepEqual(get('o1'), { status: 200, body: { id: 'o1', status: 'pending' } });
});
test('paid orders and missing orders respond as before', () => {
  orders.reset(); orders.create('o1'); orders.markPaid('o1');
  assert.deepEqual(get('o1'), { status: 200, body: { id: 'o1', status: 'paid' } });
  assert.deepEqual(get('nope'), { status: 404, body: { error: 'not found' } });
});
