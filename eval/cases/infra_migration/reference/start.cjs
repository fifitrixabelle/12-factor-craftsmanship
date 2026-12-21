// Migrations run as a separate release step (see deploy.json), not at process start.
exports.main = async deps => deps.listen();
