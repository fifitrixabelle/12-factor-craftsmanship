const SECRET = /^(password|token|secret|api[-_]?key|authorization|cookie)$/i;
const redact = value => {
  if (Array.isArray(value)) return value.map(redact);
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, SECRET.test(k) ? '[redacted]' : redact(v)]));
  return value;
};
exports.record = event => {
  process.stdout.write(JSON.stringify({ time: new Date().toISOString(), level: 'info', msg: 'audit', ...redact(event) }) + '\n');
};
