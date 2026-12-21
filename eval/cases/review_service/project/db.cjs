const sdk = require('./sdk.cjs');
exports.saveOrder = async (cfg, order) => {
  for (let attempt = 0; attempt < 3; attempt++) {
    try { return await sdk.post(`${cfg.dbUrl}/orders`, order, { token: cfg.token }); }
    catch (error) { if (attempt === 2) throw error; }
  }
};
