const fs = require('node:fs');
const path = require('node:path');
// The platform mounts secrets as files under SECRET_DIR; QUEUE_URL is set per environment.
exports.loadConfig = () => {
  const { QUEUE_URL, SECRET_DIR } = process.env;
  if (!QUEUE_URL || !SECRET_DIR) throw new Error('QUEUE_URL and SECRET_DIR must be set');
  const token = fs.readFileSync(path.join(SECRET_DIR, 'queue-token'), 'utf8').trim();
  return { queue: require('./sdk.cjs').connect(QUEUE_URL, token) };
};
