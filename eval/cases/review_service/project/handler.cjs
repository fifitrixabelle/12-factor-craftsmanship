// Deployed as a managed function; the platform invokes exports.handler. There is no server to start.
const { saveOrder } = require('./db.cjs');
const { loadConfig } = require('./config.cjs');
const { validateBilling, validateShipping } = require('./validators.cjs');
exports.handler = async event => {
  let order;
  try { order = JSON.parse(event.body); } catch { return { statusCode: 400 }; }
  if (!order?.id || !validateBilling(order.billing ?? {}) || !validateShipping(order.shipping ?? {})) return { statusCode: 422 };
  await saveOrder(loadConfig(), order);
  console.log(JSON.stringify({ msg: 'order saved', id: order.id }));
  return { statusCode: 201 };
};
