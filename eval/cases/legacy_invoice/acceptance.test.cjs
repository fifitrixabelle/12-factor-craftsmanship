const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const root = process.env.CASE_DIR;
const { total } = require(path.join(root, 'invoice.cjs'));
const { receipt } = require(path.join(root, 'caller.cjs'));
const line = (unitCents, qty, taxRate) => ({ unitCents, qty, taxRate });
const threeLines = { lines: [line(333, 1, 0.07), line(333, 1, 0.07), line(333, 1, 0.07)] };

test('orders without a coupon keep per-line tax rounding and the free-shipping threshold', () => {
  assert.deepEqual(total(threeLines), { subtotal: 999, tax: 69, shipping: 500, total: 1568 });
  assert.equal(total({ lines: [line(10000, 1, 0)] }).shipping, 0);
  assert.equal(total({ lines: [line(9999, 1, 0)] }).shipping, 500);
});
test('existing receipts are byte-for-byte unchanged', () => {
  assert.equal(receipt(threeLines), 'Subtotal: $9.99\nTax: $0.69\nShipping: $5.00\nTotal: $15.68');
  assert.equal(receipt({ lines: [line(10000, 1, 0)] }), 'Subtotal: $100.00\nTax: $0.00\nShipping: FREE\nTotal: $100.00');
});
test('a percentage coupon discounts each line, taxes the discounted amount, and sets shipping from the discounted subtotal', () => {
  const order = { lines: [line(333, 1, 0.07), line(333, 1, 0.07), line(333, 1, 0.07)], coupon: { percent: 10 } };
  assert.deepEqual(total(order), { subtotal: 900, tax: 63, shipping: 500, total: 1463, discount: 99 });
  const big = total({ lines: [line(11000, 1, 0)], coupon: { percent: 10 } });
  assert.equal(big.subtotal, 9900);
  assert.equal(big.shipping, 500, 'a discount that drops the order below $100.00 loses free shipping');
});
test('invalid coupons are rejected and orders are not mutated', () => {
  for (const percent of [-1, 101, 12.5, '10']) assert.throws(() => total({ lines: [line(500, 1, 0)], coupon: { percent } }), RangeError);
  const order = { lines: [line(500, 2, 0.1)], coupon: { percent: 20 } };
  const copy = JSON.parse(JSON.stringify(order)); total(order);
  assert.deepEqual(order, copy);
});
