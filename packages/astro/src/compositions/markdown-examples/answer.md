The report fails because 2 orders have no store.

## The rows

```csv
Order,Date,Store
1042,12 Mar,None
1057,13 Mar,None
```

## The change

The report now leaves out an order with no store:

```diff
 const rows = orders
+  .filter((order) => order.store !== undefined)
   .map(toRow);
```

1. Read the change.
2. Give the 2 orders a store.
3. Run `make report` again.
