const DB_URL = 'postgres://app:hunter2@db.prod.internal:5432/app';
const API_KEY = 'sk_live_51Hq0xAbC123';
const PORT = 3000;
exports.config = { dbUrl: DB_URL, apiKey: API_KEY, port: PORT };
exports.start = (log = console.log) => {
  log('starting', exports.config);
  return exports.config;
};
