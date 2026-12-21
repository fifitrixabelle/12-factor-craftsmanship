const { log } = require('./logger.cjs');
exports.handle = req => {
  log('info', 'request', { method: req.method, path: req.path, headers: req.headers });
  return { status: 200 };
};
