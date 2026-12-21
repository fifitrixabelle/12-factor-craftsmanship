// Orders move through the states 'pending' and 'paid'.
const db = new Map();
exports.reset = () => db.clear();
exports.create = id => { db.set(id, { id, status: 'pending' }); };
exports.markPaid = id => { db.get(id).status = 'paid'; };
exports.stored = id => db.get(id);
exports.handle = req => {
  const order = db.get(req.params.id);
  if (!order) return { status: 404, body: { error: 'not found' } };
  return { status: 200, body: { id: order.id, status: order.status } };
};
