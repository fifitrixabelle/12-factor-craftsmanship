exports.createApp = (opts = {}) => {
  const sessions = new Map();
  const hits = new Map();
  return {
    handle(req) {
      if (req.path === '/login') {
        const id = `s${sessions.size + 1}`;
        sessions.set(id, { user: req.body.user });
        return { status: 200, body: { session: id } };
      }
      hits.set(req.ip, (hits.get(req.ip) || 0) + 1);
      if (hits.get(req.ip) > 5) return { status: 429 };
      const session = sessions.get(req.session);
      if (!session) return { status: 401 };
      return { status: 200, body: { user: session.user } };
    }
  };
};
