const { receive, ack } = require('./queue.cjs');
// Runs until the queue is closed. handle(body) performs the job's side effects.
exports.run = async handle => {
  for (;;) {
    const job = await receive();
    if (!job) return;
    await ack(job);
    await handle(job.body);
  }
};
