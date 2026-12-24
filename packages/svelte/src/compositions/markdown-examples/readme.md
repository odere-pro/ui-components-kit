# Order reports

Makes 1 report of the open orders of each store. The report is ready at 6:00 each day.

## Start

You need Node 26.

```bash
make install
make report STORE=north
```

> [!TIP]
> Run `make report` with no store to get the report of all stores.

## Settings

| Name | What it does | Default |
|---|---|--:|
| `STORE` | The store of the report | All |
| `DAYS` | The number of days in the report | 7 |
| `ROWS` | The largest number of rows | 200 |

The full list is in [Commands](#commands).

## Commands

- `make install` installs the packages.
- `make report` writes the report.
- `make check` runs the tests.

## Open work

- [x] Sort the rows by the age of the order
- [ ] Add the stores of the south
