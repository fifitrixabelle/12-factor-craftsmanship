const fs = require('node:fs');
// Inserts the default billing plans into the database file.
exports.seed = file => {
  const db = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : { plans: [] };
  for (const name of ['free', 'team', 'enterprise']) db.plans.push({ name });
  fs.writeFileSync(file, JSON.stringify(db));
};
if (require.main === module) exports.seed(process.env.DB_FILE);
