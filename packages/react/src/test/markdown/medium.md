---
kicker: Runbook
owner: The order team
---

# Start the order service

Use this runbook after an update of the order service. It takes about 10 minutes.

## Before you start

- [x] The update is in the test system
- [x] The team knows the time
- [ ] The backup is not older than 1 day

> [!WARNING]
> Do not start the service while a backup runs. The service then waits for the database.

## Start the service

1. Get the last version.
2. Start the service:

   ```bash
   make start SERVICE=orders
   ```

3. Open the status page. The state must be *ready*.

![The path of one order: the shop, the order service and the store](order-path.svg "The path of one order.")

## Check the result

| Check | Command | Limit (s) |
|---|---|---:|
| The service answers | `make ping` | 1 |
| An order goes through | `make order-test` | 5 |
| The [weekly notes](simple.md) are up to date | None | 0 |

> The service is ready when each check passes 2 times.

If a check fails, read [the design of the service](complex.md).
