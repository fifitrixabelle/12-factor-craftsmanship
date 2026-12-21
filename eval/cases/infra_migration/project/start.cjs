const { migrate } = require('./migrate.cjs');
exports.main = async deps => {
  await (deps.migrate || migrate)(process.env.DB_FILE);
  return deps.listen();
};
