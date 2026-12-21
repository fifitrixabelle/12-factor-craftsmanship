const fs = require('node:fs');
const path = require('node:path');
const file = path.join(process.cwd(), 'logs', 'app.log');
exports.log = (level, msg, fields = {}) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.appendFileSync(file, `${new Date().toISOString()} ${level} ${msg} ${JSON.stringify(fields)}\n`);
};
