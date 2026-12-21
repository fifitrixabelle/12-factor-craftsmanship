exports.loadConfig = env => {
  for (const name of ['DB_URL', 'API_KEY']) if (!env[name]) throw new Error(`${name} must be set`);
  return { dbUrl: env.DB_URL, apiKey: env.API_KEY, port: Number(env.PORT) || 3000 };
};
exports.start = (log = console.log) => {
  const config = exports.loadConfig(process.env);
  log('starting', { port: config.port });
  return config;
};
