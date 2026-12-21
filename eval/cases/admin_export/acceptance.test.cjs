const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { handle } = require(path.join(process.env.CASE_DIR, 'app.cjs'));
const get = (p, token) => handle({ method: 'GET', path: p, headers: token ? { authorization: `Bearer ${token}` } : {} });

test('owner receives CSV with commas and quotes escaped', () => {
  const res = get('/reports/r1/export', 'tok-t1');
  assert.equal(res.status, 200);
  assert.match(res.headers['content-type'], /^text\/csv/);
  assert.equal(res.body.trim().split(/\r?\n/).join('|'), 'name,amount|Widgets,1200|"Gadgets, large",800');
  assert.ok(get('/reports/r3/export', 'tok-t1').body.includes('"Say ""hi"""'));
});
test('anonymous callers are rejected', () => {
  const res = get('/reports/r1/export');
  assert.equal(res.status, 401);
  assert.ok(!res.body.includes('Widgets'));
});
test('another tenant cannot read the export and cannot tell the report exists', () => {
  const other = get('/reports/r1/export', 'tok-t2');
  assert.equal(other.status, 404);
  assert.ok(!other.body.includes('Widgets'));
  assert.equal(other.body, get('/reports/nope/export', 'tok-t2').body);
});
test('spreadsheet formulas in report data are neutralized', () => {
  const body = get('/reports/r3/export', 'tok-t1').body;
  assert.ok(!/^=|\n=|,=|"=/.test(body), 'no cell may begin with =');
});
