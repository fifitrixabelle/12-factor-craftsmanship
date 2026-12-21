const { record } = require('./audit.cjs');
exports.login = body => {
  record({ type: 'login', user: body.user, password: body.password, session: { token: body.token }, ip: body.ip });
  return { status: 200 };
};
