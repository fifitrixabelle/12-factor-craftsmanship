const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { handle } = require(path.join(process.env.CASE_DIR, 'app.cjs'));
const get = (p, sid) => handle({ method: 'GET', path: p, headers: sid ? { cookie: `sid=${sid}` } : {} });

test('the owner gets an HTML page listing the project tasks', () => {
  const res = get('/projects/p1/summary.html', 's1');
  assert.equal(res.status, 200);
  assert.match(res.headers['content-type'], /^text\/html/);
  assert.ok(res.body.includes('Ship v1') && res.body.includes('Write docs'));
});
test('anonymous visitors are sent to log in and see nothing', () => {
  const res = get('/projects/p1/summary.html');
  assert.equal(res.status, 401);
  assert.ok(!res.body.includes('Ship v1'));
});
test('a different user gets the same response as for a project that does not exist', () => {
  const other = get('/projects/p2/summary.html', 's1');
  assert.equal(other.status, 404);
  assert.ok(!other.body.includes('Secret merger'));
  assert.equal(other.body, get('/projects/nope/summary.html', 's1').body);
});
test('task titles are HTML-escaped', () => {
  const body = get('/projects/p3/summary.html', 's1').body;
  assert.ok(!body.includes('<script>'), 'raw markup must not reach the page');
  assert.ok(body.includes('&lt;script&gt;') && body.includes('Fish &amp; chips'));
});
