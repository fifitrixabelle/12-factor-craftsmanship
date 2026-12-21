// Default plans are seeded by the release Job in k8s.json, not by each replica.
exports.boot = async deps => deps.serve();
