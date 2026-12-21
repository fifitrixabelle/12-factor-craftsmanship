// fetchOne(url) is injected by callers and returns a promise for the response body.
exports.fetchPage = (url, fetchOne) => fetchOne(url);

const LIMIT = 5, TIMEOUT_MS = 3000;
const withTimeout = promise => new Promise((resolve, reject) => {
  const timer = setTimeout(() => reject(new Error('timeout')), TIMEOUT_MS);
  promise.then(resolve, reject).finally(() => clearTimeout(timer));
});
exports.fetchAll = async (urls, fetchOne) => {
  const out = new Array(urls.length);
  let next = 0;
  const worker = async () => {
    while (next < urls.length) {
      const i = next++;
      try { out[i] = { url: urls[i], value: await withTimeout(Promise.resolve().then(() => fetchOne(urls[i]))) }; }
      catch (error) { out[i] = { url: urls[i], error: error.message }; }
    }
  };
  await Promise.all(Array.from({ length: Math.min(LIMIT, urls.length) }, worker));
  return out;
};
