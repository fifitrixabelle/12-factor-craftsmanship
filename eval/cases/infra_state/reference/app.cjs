const crypto = require('node:crypto');
exports.createApp = (opts = {}) => {
  const { store } = opts;
  return {
    handle(req) {
      if (req.path === '/login') {
        const id = crypto.randomUUID();
        store.set(`session:${id}`, { user: req.body.user });
        return { status: 200, body: { session: id } };
      }
      if (store.incr(`hits:${req.ip}`) > 5) return { status: 429 };
      const session = store.get(`session:${req.session}`);
      if (!session) return { status: 401 };
      return { status: 200, body: { user: session.user } };
    }
  };
};
