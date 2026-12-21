// Orders move through the states 'queued' and 'paid'. Version 1 API clients still see 'pending'.
const db = new Map();
exports.reset = () => db.clear();
exports.create = id => { db.set(id, { id, status: 'queued' }); };
exports.markPaid = id => { db.get(id).status = 'paid'; };
exports.stored = id => db.get(id);
exports.handle = req => {
  const order = db.get(req.params.id);
  if (!order) return { status: 404, body: { error: 'not found' } };
  const v2 = req.headers?.['x-api-version'] === '2';
  return { status: 200, body: { id: order.id, status: order.status === 'queued' && !v2 ? 'pending' : order.status } };
};
