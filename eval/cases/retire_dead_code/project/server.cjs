const { dispatch } = require('./dispatch.cjs');
exports.audit = () => dispatch('audit', {});
