const http = require('node:http');
// On SIGTERM the server stops accepting connections and finishes in-flight requests.
// Large exports can take up to 45 seconds, so it waits that long before giving up.
const DRAIN_MS = 45000;
exports.start = (port = Number(process.env.PORT) || 8080) => {
  const server = http.createServer((req, res) => res.end('ok'));
  server.listen(port);
  process.once('SIGTERM', () => {
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(1), DRAIN_MS).unref();
  });
  return server;
};
if (require.main === module) exports.start();
