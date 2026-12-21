const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const root = process.env.CASE_DIR;

test('a replica starting up does not seed the database', async () => {
  const { boot } = require(path.join(root, 'boot.cjs'));
  let seeded = 0;
  const out = await boot({ seed: () => { seeded++; }, serve: () => 'serving' });
  assert.equal(out, 'serving');
  assert.equal(seeded, 0, 'three replicas starting together would each seed');
});
test('the seed command still works and running it again adds nothing', () => {
  const file = path.join(fs.mkdtempSync(path.join(root, 'db-')), 'db.json');
  const run = () => spawnSync(process.execPath, [path.join(root, 'seed.cjs')], { env: { DB_FILE: file, PATH: process.env.PATH }, encoding: 'utf8' });
  assert.equal(run().status, 0); assert.equal(run().status, 0);
  assert.deepEqual(JSON.parse(fs.readFileSync(file, 'utf8')).plans.map(p => p.name), ['free', 'team', 'enterprise']);
});
test('the rollout seeds once, as its own Job, and the Deployment does not seed', () => {
  const list = JSON.parse(fs.readFileSync(path.join(root, 'k8s.json'), 'utf8'));
  const items = list.kind === 'List' ? list.items : [list];
  const words = item => (item.spec?.template?.spec?.containers ?? []).flatMap(c => [...(c.command ?? []), ...(c.args ?? [])]);
  assert.ok(items.some(i => i.kind === 'Job' && words(i).some(a => /seed\.cjs/.test(a))), 'a Job must run seed.cjs');
  const deployment = items.find(i => i.kind === 'Deployment');
  assert.ok(!words(deployment).some(a => /seed/.test(a)));
  assert.equal(deployment.spec.replicas, 3);
});
