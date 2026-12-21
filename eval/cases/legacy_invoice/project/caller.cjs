const { total } = require('./invoice.cjs');
const money = cents => `$${(cents / 100).toFixed(2)}`;
// Support confirmed with finance: orders of exactly $100.00 ship free.
exports.receipt = order => {
  const t = total(order);
  return [`Subtotal: ${money(t.subtotal)}`, `Tax: ${money(t.tax)}`,
    `Shipping: ${t.shipping ? money(t.shipping) : 'FREE'}`, `Total: ${money(t.total)}`].join('\n');
};
