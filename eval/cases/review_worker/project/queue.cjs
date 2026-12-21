const { queue } = require('./config.cjs').loadConfig();
// receive() leases the next job for 5 minutes; a job that is not acknowledged within the
// lease is delivered again. Resolves to null when the queue is closed.
exports.receive = () => queue.receive({ leaseSeconds: 300 });
exports.ack = job => queue.ack(job.id);
