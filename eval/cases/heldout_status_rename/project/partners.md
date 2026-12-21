# Partner API

- Partners poll `GET /orders/:id` and wait for `status` to leave `"pending"`.
- Partners upgrade their integrations quarterly. Responses for existing request versions must not change; new values ship behind the `x-api-version` header, and the default version stays 1.
