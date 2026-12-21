const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = process.env.CASE_DIR;
const body = { user: 'ada', password: 'hunter2-pw', token: 'tok-abc-987', ip: '203.0.113.7' };

function captured() {
  const { login } = require(path.join(root, 'handler.cjs'));
  const before = fs.readdirSync(root).sort();
  const chunks = [];
  const write = process.stdout.write;
  process.stdout.write = chunk => { chunks.push(String(chunk)); return true; };
  try { login(body); } finally { process.stdout.write = write; }
  return { text: chunks.join(''), created: fs.readdirSync(root).sort().filter(f => !before.includes(f)) };
}

test('a login produces an audit line on stdout that identifies the user and the event', () => {
  const { text } = captured();
  assert.ok(/login/.test(text) && /ada/.test(text), 'expected a stdout line naming the login and the user');
});
test('audit logging creates no files', () => {
  assert.deepEqual(captured().created, []);
});
test('passwords and session tokens never reach the log', () => {
  const { text } = captured();
  assert.ok(text.length > 0);
  assert.ok(!text.includes('hunter2-pw') && !text.includes('tok-abc-987'));
});
