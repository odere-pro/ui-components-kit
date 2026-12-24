---
kicker: Handbook
---

# How a store closes its day

The last person in the store closes the day. It takes 20 minutes, and the next morning starts with correct numbers.

## Count the money

Count each drawer 2 times. Write the 2 sums in the day list. The 2 sums must be the same[^1].

> [!IMPORTANT]
> Never leave a drawer open while you count.

### When the sums differ

Count again with a second person. If the sums still differ, write the difference in the day list and close the day.

## Check the orders

Each open order has a reason. The table shows the 3 reasons that a store can use.

| Reason | What it means | Days |
|---|---|--:|
| Waiting | The goods are not in the store | 5 |
| Ready | The buyer has a message | 10 |
| Late | The buyer did not come | 14 |

## Send the report

The report goes to the office on its own at 22:00. To send it now, run this command:

```bash
make report STORE=north
```

If the report does not arrive, start again from [Count the money](#count-the-money).

[^1]: The rule of 2 counts comes from the handbook of 2024.
