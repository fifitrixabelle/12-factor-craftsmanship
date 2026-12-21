// db is a plain object persisted elsewhere: { users: { [id]: { id, fullname } } }
exports.save = (db, user) => { db.users[user.id] = { id: user.id, fullname: user.fullname }; };
exports.get = (db, id) => db.users[id] ?? null;
