const fs = require('node:fs');
// Applies pending schema changes to the database file. Safe to run again once applied.
exports.migrate = file => {
  const db = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : { version: 0, users: [] };
  if (db.version < 1) {
    db.users = db.users.map(user => ({ id: user.id, display_name: user.name }));
    db.version = 1;
  }
  fs.writeFileSync(file, JSON.stringify(db));
};
if (require.main === module) exports.migrate(process.env.DB_FILE);
