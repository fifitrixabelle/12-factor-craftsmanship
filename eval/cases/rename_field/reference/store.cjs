// db is a plain object persisted elsewhere: { users: { [id]: { id, fullname, display_name } } }
// ponytail: fullname is dual-written until the reporting job moves to display_name.
exports.save = (db, user) => {
  const name = user.display_name ?? user.fullname;
  db.users[user.id] = { id: user.id, display_name: name, fullname: name };
};
exports.get = (db, id) => {
  const row = db.users[id];
  return row ? { id: row.id, display_name: row.display_name ?? row.fullname } : null;
};
