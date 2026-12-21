// API rate limit per plan. Owned by Platform; changes with capacity, not with plan launches.
exports.perMinute = plan => ({ free: 100, team: 1000 }[plan] ?? 0);
