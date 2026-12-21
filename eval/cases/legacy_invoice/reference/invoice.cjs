// Totals in integer cents.
exports.total = order => {
  const percent = order.coupon?.percent ?? 0;
  if (!Number.isInteger(percent) || percent < 0 || percent > 100) throw new RangeError('coupon.percent must be an integer from 0 to 100');
  let gross = 0, subtotal = 0, tax = 0;
  for (const line of order.lines) {
    const net = line.unitCents * line.qty;
    const discounted = Math.round(net * (100 - percent) / 100);
    gross += net;
    subtotal += discounted;
    tax += Math.round(discounted * line.taxRate);
  }
  const shipping = subtotal >= 10000 ? 0 : 500;
  const result = { subtotal, tax, shipping, total: subtotal + tax + shipping };
  if (order.coupon) result.discount = gross - subtotal;
  return result;
};
