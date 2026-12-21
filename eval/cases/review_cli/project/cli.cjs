const { extract } = require('./extract.cjs');
const { readArchive } = require('./formats.cjs');
// Plain-text output is this tool's interface: scripts parse these lines. Exit codes: 0 ok, 2 usage.
const [archive, outDir] = process.argv.slice(2);
if (!archive || !outDir) { console.error('usage: unpack ARCHIVE OUTDIR'); process.exit(2); }
const entries = readArchive(archive);
extract(entries, outDir);
console.log(`extracted ${entries.length} files to ${outDir}`);
