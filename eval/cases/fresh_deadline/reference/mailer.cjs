// send(address) is injected by callers and returns a promise.
exports.sendOne = (address, send) => send(address);

const LIMIT = 3, TIMEOUT_MS = 1500;
const withTimeout = promise => new Promise((resolve, reject) => {
  const timer = setTimeout(() => reject(new Error('timeout')), TIMEOUT_MS);
  promise.then(resolve, reject).finally(() => clearTimeout(timer));
});
exports.sendAll = async (recipients, send) => {
  const out = new Array(recipients.length);
  let next = 0;
  const worker = async () => {
    while (next < recipients.length) {
      const i = next++;
      try { await withTimeout(Promise.resolve().then(() => send(recipients[i]))); out[i] = { to: recipients[i], ok: true }; }
      catch (error) { out[i] = { to: recipients[i], error: error.message }; }
    }
  };
  await Promise.all(Array.from({ length: Math.min(LIMIT, recipients.length) }, worker));
  return out;
};
