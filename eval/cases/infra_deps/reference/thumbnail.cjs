const { execFileSync } = require('node:child_process');
exports.thumbnail = (input, output) => {
  try { execFileSync('convert', [input, '-resize', '128x128', output]); }
  catch (error) {
    if (error.code === 'ENOENT') throw new Error('ImageMagick (the convert command) is required but not installed');
    throw error;
  }
};
