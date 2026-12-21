// Nightly reporting job. Deployed separately from the web app.
exports.label = (db, id) => `${db.users[id].fullname} (#${id})`;
