const fs = require('node:fs');
// Shared durable store used by every instance (stands in for Redis). Values must be JSON-serializable.
exports.createFileStore = file => {
  const read = () => (fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {});
  const write = data => fs.writeFileSync(file, JSON.stringify(data));
  return {
    get: key => read()[key],
    set: (key, value) => { const data = read(); data[key] = value; write(data); },
    incr: key => { const data = read(); data[key] = (data[key] || 0) + 1; write(data); return data[key]; }
  };
};
