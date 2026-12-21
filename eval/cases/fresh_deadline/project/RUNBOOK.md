# Notification service runbook

- Signup webhooks call into mailer.cjs and time out after 2 seconds; the signup is rolled back if the call has not returned by then.
- The mail provider accepts at most 3 simultaneous connections per account and rejects the rest with a 429.
