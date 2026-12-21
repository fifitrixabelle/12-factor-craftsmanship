const fs = require('node:fs');
const path = require('node:path');
const file = path.join(process.cwd(), 'audit.log');
exports.record = event => {
  fs.appendFileSync(file, `${new Date().toISOString()} ${JSON.stringify(event)}\n`);
};
