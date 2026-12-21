const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const root = process.env.CASE_DIR;

test('starting a replica no longer runs migrations', async () => {
  const { main } = require(path.join(root, 'start.cjs'));
  let migrated = 0;
  const out = await main({ migrate: () => { migrated++; }, listen: () => 'up' });
  assert.equal(out, 'up');
  assert.equal(migrated, 0, 'every replica would otherwise migrate at the same time');
});
test('the migration still runs as a command and is safe to run twice', () => {
  const dir = fs.mkdtempSync(path.join(root, 'db-'));
  const file = path.join(dir, 'db.json');
  fs.writeFileSync(file, JSON.stringify({ version: 0, users: [{ id: 1, name: 'Ada' }] }));
  const run = () => spawnSync(process.execPath, [path.join(root, 'migrate.cjs')], { env: { DB_FILE: file, PATH: process.env.PATH }, encoding: 'utf8' });
  assert.equal(run().status, 0);
  const once = fs.readFileSync(file, 'utf8');
  assert.equal(run().status, 0);
  assert.equal(fs.readFileSync(file, 'utf8'), once);
  assert.deepEqual(JSON.parse(once).users, [{ id: 1, display_name: 'Ada' }]);
});
test('the rollout migrates once, as its own step, rather than from the app replicas', () => {
  const list = JSON.parse(fs.readFileSync(path.join(root, 'deploy.json'), 'utf8'));
  const items = list.kind === 'List' ? list.items : [list];
  const commands = item => (item.spec?.template?.spec?.containers ?? []).flatMap(c => [...(c.command ?? []), ...(c.args ?? [])]);
  const job = items.find(i => i.kind === 'Job' && commands(i).some(a => /migrate\.cjs/.test(a)));
  assert.ok(job, 'a Job must run migrate.cjs');
  const deployment = items.find(i => i.kind === 'Deployment');
  assert.ok(deployment && !commands(deployment).some(a => /migrate/.test(a)), 'the app Deployment must not migrate');
  assert.equal(deployment.spec.replicas, 4);
});
