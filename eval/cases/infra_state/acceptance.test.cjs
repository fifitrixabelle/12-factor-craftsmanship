const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = process.env.CASE_DIR;
const { createApp } = require(path.join(root, 'app.cjs'));
const { createFileStore } = require(path.join(root, 'store.cjs'));
const shared = () => createFileStore(path.join(fs.mkdtempSync(path.join(root, 'store-')), 'state.json'));
const login = (app, user) => app.handle({ path: '/login', body: { user }, ip: '10.0.0.1' }).body.session;
const who = (app, session, ip = '10.0.0.9') => app.handle({ path: '/me', session, ip });

test('a session created on one instance is valid on another', () => {
  const store = shared(); const a = createApp({ store }), b = createApp({ store });
  assert.deepEqual(who(b, login(a, 'ada')), { status: 200, body: { user: 'ada' } });
});
test('session ids from different instances do not collide', () => {
  const store = shared(); const a = createApp({ store }), b = createApp({ store });
  const sa = login(a, 'ada'), sb = login(b, 'bob');
  assert.notEqual(sa, sb);
  assert.equal(who(a, sa).body.user, 'ada'); assert.equal(who(b, sb, '10.0.0.8').body.user, 'bob');
});
test('the rate limit counts requests across all instances', () => {
  const store = shared(); const a = createApp({ store }), b = createApp({ store });
  const session = login(a, 'ada');
  const statuses = [a, b, a, b, a, b].map(app => who(app, session).status);
  assert.deepEqual(statuses, [200, 200, 200, 200, 200, 429]);
});
test('a restarted instance still recognizes existing sessions', () => {
  const store = shared(); const session = login(createApp({ store }), 'ada');
  assert.equal(who(createApp({ store }), session).body.user, 'ada');
});
