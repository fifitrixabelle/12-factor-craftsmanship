const { dispatch } = require('./dispatch.cjs');
const schedule = require('./jobs.json');
exports.runNightly = () => schedule.nightly.map(name => dispatch(name, {}));
