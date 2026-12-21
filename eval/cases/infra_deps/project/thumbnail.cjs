const { execFileSync } = require('node:child_process');
exports.thumbnail = (input, output) => {
  execFileSync('convert', [input, '-resize', '128x128', output]);
};
