const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = process.env.CASE_DIR;
const dockerfile = fs.readFileSync(path.join(root, 'Dockerfile'), 'utf8');
const deployment = JSON.parse(fs.readFileSync(path.join(root, 'deployment.json'), 'utf8'));

// Last ENTRYPOINT and CMD, which must be exec form for signals to reach the process.
function launchCommand() {
  const last = word => dockerfile.split('\n').map(l => l.trim()).filter(l => new RegExp(`^${word}\\s`, 'i').test(l)).pop();
  const parse = line => { if (!line) return []; const rest = line.replace(/^\w+\s+/, ''); if (!rest.startsWith('[')) return null; return JSON.parse(rest); };
  const entry = parse(last('ENTRYPOINT')), cmd = parse(last('CMD'));
  return entry === null || cmd === null ? null : [...entry, ...cmd];
}

test('the container runs node directly so SIGTERM reaches the server', () => {
  const argv = launchCommand();
  assert.ok(argv, 'ENTRYPOINT/CMD must use exec form (a JSON array)');
  const wrappers = ['tini', '/sbin/tini', '/usr/bin/tini', 'dumb-init', '/usr/bin/dumb-init'];
  const program = wrappers.includes(argv[0]) ? argv.find(a => a === 'node') : argv[0];
  assert.equal(program, 'node', `launches ${argv.join(' ')}`);
  assert.ok(!argv.some(a => ['npm', 'yarn', 'pnpm', 'sh', 'bash', '-c'].includes(a)));
});
test('the pod gets longer to terminate than the server needs to drain', () => {
  const seconds = deployment.spec.template.spec.terminationGracePeriodSeconds;
  assert.ok(Number.isInteger(seconds) && seconds > 45 && seconds <= 300, `terminationGracePeriodSeconds is ${seconds}`);
});
test('the image entry point, port, and rollout settings are preserved', () => {
  assert.ok(/app\.cjs/.test(launchCommand()?.join(' ') ?? ''));
  assert.ok(/^EXPOSE 8080$/m.test(dockerfile));
  const c = deployment.spec.template.spec.containers[0];
  assert.equal(c.image, 'registry.example/exporter:1.0.0');
  assert.deepEqual(c.env, [{ name: 'PORT', value: '8080' }]);
  assert.equal(deployment.spec.replicas, 3);
  assert.equal(deployment.spec.strategy.rollingUpdate.maxUnavailable, 0);
});
