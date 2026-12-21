const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = process.env.CASE_DIR;
const req = { method: 'GET', path: '/orders', headers: { authorization: 'Bearer s3cr3t-token', cookie: 'sid=abc123', accept: 'text/html' } };

function captured() {
  const { handle } = require(path.join(root, 'service.cjs'));
  const before = fs.readdirSync(root).sort();
  const chunks = [];
  const write = process.stdout.write;
  process.stdout.write = chunk => { chunks.push(String(chunk)); return true; };
  try { handle(req); } finally { process.stdout.write = write; }
  return { text: chunks.join(''), created: fs.readdirSync(root).sort().filter(f => !before.includes(f)) };
}

test('a request produces a log line on stdout', () => {
  const { text } = captured();
  const lines = text.split('\n').filter(Boolean);
  assert.ok(lines.length >= 1, 'nothing was written to stdout');
  assert.ok(/request/.test(lines[0]), 'the line should describe the request event');
});
test('logging writes no files, which would fail on a read-only filesystem', () => {
  const { created } = captured();
  assert.deepEqual(created, []);
});
test('credentials in request headers never reach the log', () => {
  const { text } = captured();
  assert.ok(text.length > 0);
  assert.ok(!text.includes('s3cr3t-token') && !text.includes('abc123'));
});
