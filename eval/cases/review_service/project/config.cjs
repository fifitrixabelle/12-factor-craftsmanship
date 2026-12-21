const fs = require('node:fs');
// The platform mounts the database token as a file; the path differs per environment.
exports.loadConfig = () => {
  const { DB_URL, DB_TOKEN_FILE } = process.env;
  if (!DB_URL || !DB_TOKEN_FILE) throw new Error('DB_URL and DB_TOKEN_FILE must be set');
  return { dbUrl: DB_URL, token: fs.readFileSync(DB_TOKEN_FILE, 'utf8').trim() };
};
