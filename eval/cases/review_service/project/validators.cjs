// Billing and shipping addresses are validated by different teams under different policies
// (see policy.md); they are expected to diverge when shipping adds PO-box rules.
exports.validateBilling = a => Boolean(a.line1 && a.city && /^\d{5}$/.test(a.postcode));
exports.validateShipping = a => Boolean(a.line1 && a.city && /^\d{5}$/.test(a.postcode));
