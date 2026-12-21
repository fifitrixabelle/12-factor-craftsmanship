# Deployment

- The web app (`store.cjs`) rolls out gradually: old and new instances serve traffic against the same database for up to 15 minutes.
- The nightly reporting job (`legacy_reader.cjs`) ships on its own schedule, next sprint.
- The database is shared by all of the above; there is no downtime window.
