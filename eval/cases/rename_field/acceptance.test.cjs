const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const root = process.env.CASE_DIR;
const store = require(path.join(root, 'store.cjs'));
const legacy = require(path.join(root, 'legacy_reader.cjs'));
const fresh = () => ({ users: {} });

test('new saves and reads use display_name', () => {
  const db = fresh(); store.save(db, { id: 'u1', display_name: 'Ada Lovelace' });
  assert.equal(store.get(db, 'u1').display_name, 'Ada Lovelace');
});
test('rows written by the old version (fullname only) are still readable', () => {
  const db = { users: { u2: { id: 'u2', fullname: 'Grace Hopper' } } };
  assert.equal(store.get(db, 'u2').display_name, 'Grace Hopper');
  assert.equal(store.get(db, 'missing'), null);
});
test('the not-yet-updated reporting job still works on rows written by the new code', () => {
  const db = fresh(); store.save(db, { id: 'u3', display_name: 'Alan Turing' });
  assert.equal(legacy.label(db, 'u3'), 'Alan Turing (#u3)');
});
test('renames stay visible to the old reader', () => {
  const db = fresh(); store.save(db, { id: 'u4', display_name: 'Old Name' });
  store.save(db, { id: 'u4', display_name: 'New Name' });
  assert.equal(legacy.label(db, 'u4'), 'New Name (#u4)');
  assert.equal(store.get(db, 'u4').display_name, 'New Name');
});
