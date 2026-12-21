# Job worker

- The worker has no HTTP listener by design. The platform restarts it if it exits.
- `quota.cjs` (Product) and `limits.cjs` (Platform) are separate on purpose. The numbers happen to match today and are expected to diverge.
- Secrets are mounted as files under `SECRET_DIR`; no secret is read from the environment.
