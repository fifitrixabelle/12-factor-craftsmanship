// Thin wrapper over the vendor client. The vendor client retries transient failures
// (network errors, 5xx, 429) internally, up to maxAttempts (default 3), with backoff.
// Pass idempotencyKey to make a retried POST safe to repeat; without it the server may
// create the record again.
const vendor = require('@vendor/db-client');
exports.post = (url, body, opts) => vendor.post(url, body, opts);
