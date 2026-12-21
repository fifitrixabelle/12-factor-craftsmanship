const fs = require('node:fs');
const path = require('node:path');
// Writes each archive entry under outDir.
exports.extract = (entries, outDir) => {
  for (const entry of entries) {
    const target = path.join(outDir, entry.name);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, entry.data);
  }
};
