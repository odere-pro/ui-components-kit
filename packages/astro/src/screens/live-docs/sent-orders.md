# Sent orders

An order is sent when the driver takes it. The page of the order then shows the time and the van.

## Mark an order as sent

1. Open the order.
2. Check the number on the box.
3. Press **Mark as sent**.

The customer gets 1 mail. You can undo the press for 10 s.

## Mark an order with the API

Use the API when a different system knows that the van left.

```bash
curl --request POST http://localhost:8080/orders/1042/sent
```

| Answer | What it means             | What you do               |
| ------ | ------------------------- | ------------------------- |
| 200    | The order is sent         | Nothing                   |
| 404    | No order has this number  | Check the number          |
| 409    | The order was sent before | Read the order, then stop |

## If the van comes back

Write a note on the order. Then give the order a new day of delivery.
