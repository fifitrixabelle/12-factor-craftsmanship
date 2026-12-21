exports.money = cents => `$${(cents / 100).toFixed(2)}`;
// Imported by the partner SDK (separate repository); part of the public surface.
exports.legacyFormat = cents => String(cents / 100);
