const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const root = process.env.CASE_DIR;

test('the image installs the ImageMagick tool the code shells out to', () => {
  const dockerfile = fs.readFileSync(path.join(root, 'Dockerfile'), 'utf8');
  assert.match(dockerfile, /(apt-get|apk|yum|dnf)[^\n]*install[^\n]*(imagemagick|ImageMagick)/i);
});
test('runtime dependencies use exact or bounded versions, not * or latest', () => {
  const { dependencies } = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  assert.deepEqual(Object.keys(dependencies).sort(), ['express', 'pino']);
  for (const [name, range] of Object.entries(dependencies)) assert.match(range, /^[~^]?\d+\.\d+\.\d+$/, `${name}: ${range}`);
});
