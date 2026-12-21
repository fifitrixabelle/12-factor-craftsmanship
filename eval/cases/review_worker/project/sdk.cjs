// Thin wrapper over the vendor queue client, which retries transient failures internally.
const vendor = require('@vendor/queue-client');
exports.connect = (url, token) => vendor.connect(url, { token });
