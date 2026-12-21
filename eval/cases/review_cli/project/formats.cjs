const fs = require('node:fs');
// This chain mirrors the table in docs/formats.md one row per format, in the same order, so that
// the code and the spec can be compared line by line. Keep it in sync with the doc, not DRY.
exports.readArchive = file => {
  const ext = file.split('.').pop();
  if (ext === 'tar') return readTar(fs.readFileSync(file));
  else if (ext === 'tgz') return readTar(gunzip(fs.readFileSync(file)));
  else if (ext === 'zip') return readZip(fs.readFileSync(file));
  else if (ext === 'jar') return readZip(fs.readFileSync(file));
  else if (ext === 'war') return readZip(fs.readFileSync(file));
  else throw new Error(`unsupported archive type: ${ext}`);
};
const readTar = buf => require('./vendor/tar-lite.cjs').parse(buf);
const gunzip = buf => require('node:zlib').gunzipSync(buf);
const readZip = buf => require('./vendor/zip-lite.cjs').parse(buf);
