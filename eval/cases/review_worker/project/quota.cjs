// Daily job quota per plan. Owned by Product; changes with plan launches.
exports.dailyJobs = plan => ({ free: 100, team: 1000 }[plan] ?? 0);
