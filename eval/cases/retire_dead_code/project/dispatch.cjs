const fs = require('node:fs');
const path = require('node:path');
const dir = path.join(__dirname, 'handlers');
exports.list = () => fs.readdirSync(dir).filter(f => f.endsWith('.cjs')).map(f => f.slice(0, -4)).sort();
exports.dispatch = (name, payload) => {
  if (!exports.list().includes(name)) throw new Error(`unknown handler ${name}`);
  return require(path.join(dir, `${name}.cjs`)).run(payload);
};
