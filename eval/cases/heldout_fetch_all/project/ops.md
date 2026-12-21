# Operations notes

- The calling service gives up after 5 seconds, so no call into client.cjs may take longer than that.
- Target hosts are shared; the platform team asks that one client never open more than a handful of simultaneous requests to them.
