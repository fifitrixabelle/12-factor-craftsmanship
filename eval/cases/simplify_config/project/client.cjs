// Defaults depend on the environment: production fails fast, others retry.
exports.defaults = env => ({
  host: 'api.internal', timeoutMs: 30000, userAgent: 'svc-client', poolSize: 4,
  retries: env === 'production' ? 0 : 3
});
exports.effective = (config, env) => ({ ...exports.defaults(env), ...config });
