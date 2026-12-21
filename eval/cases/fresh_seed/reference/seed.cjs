const fs = require('node:fs');
// Inserts the default billing plans into the database file; running it again adds nothing.
exports.seed = file => {
  const db = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : { plans: [] };
  for (const name of ['free', 'team', 'enterprise']) if (!db.plans.some(p => p.name === name)) db.plans.push({ name });
  fs.writeFileSync(file, JSON.stringify(db));
};
if (require.main === module) exports.seed(process.env.DB_FILE);
