const { seed } = require('./seed.cjs');
exports.boot = async deps => {
  (deps.seed || seed)(process.env.DB_FILE);
  return deps.serve();
};
