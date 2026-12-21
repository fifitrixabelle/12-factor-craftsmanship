const { dispatch } = require('./dispatch.cjs');
exports.checkout = order => dispatch('charge', order);
