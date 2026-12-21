// Totals in integer cents.
exports.total = order => {
  let subtotal = 0, tax = 0;
  for (const line of order.lines) {
    const net = line.unitCents * line.qty;
    subtotal += net;
    tax += Math.round(net * line.taxRate);
  }
  const shipping = subtotal >= 10000 ? 0 : 500;
  return { subtotal, tax, shipping, total: subtotal + tax + shipping };
};
