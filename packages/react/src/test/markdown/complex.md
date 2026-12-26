---
kicker: Design record
status: Accepted
tags: [orders, queue]
---

<!-- A comment of the writer. It does not show on the page. -->

# How the order service works with `queues`

<p align="center">The order team keeps this record. <b>Read it before a large change.</b></p>

The service takes an order, puts it in a queue and answers at once[^1]. The [runbook](medium.md) starts it, and the [queue rules](#queue-rules) tell what can go wrong.

## Goals

1. **Quick answer.** The shop gets an answer in 200 ms or less.
2. **No lost order.** Each order is in the store or in the queue:
   - the store holds the closed orders
   - the queue holds the open orders
     - an order waits 30 s at most
     - after 3 tries, a person looks at it
3. ~~One database for each shop.~~ The team dropped this goal.

### Work that is left

- [x] Write the queue
- [ ] Measure the queue with 10,000 orders
  - [x] Make the test data
  - [ ] Run the test at night

---

## Queue rules

> [!NOTE] The queue is not a store
> An order leaves the queue after 1 day. Read the state from the store.

> [!TIP]
> Give each order its own key:
>
> ```ts
> export const keyOf = (order: Order): string => `${order.shop}-${order.number}`;
> ```

> [!CAUTION]
> A second worker with the same key takes the same order.

> [!QUESTION] Who looks at an order after 3 tries? See [the runbook](medium.md).

The first version of this record said:

> A queue is a promise.
>
> > And a promise needs a date.

### The states of an order

| State | Set by | Next state | Orders | Time (ms) |
|:---|:---|:---|---:|---:|
| `new` | The shop | `waiting` | 1,204 | 12 |
| `waiting` | The [queue](#queue-rules) | `done` or `error` | 310 | 8,400 |
| `done` | The worker | None | 98,113 | 95 |
| `error` | The worker, after **3** tries | `new`, by a person[^2] | 7 | 30,000 |

### The answer of the service

```json
{
  "order": "north-1042",
  "state": "waiting",
  "tries": 1
}
```

```mermaid
flowchart LR
  shop --> service --> queue --> worker --> store
```

## The path of an order

![The path of one order: the shop, the order service and the store](order-path.svg "The service answers before the store has the order.")

<details>
<summary>Why there is no second queue</summary>

A second queue makes the order of the messages unclear.

</details>

Press <kbd>Ctrl</kbd> and <kbd>C</kbd> to stop a worker.<br>It then puts its order back.

## Text that is not safe

A file can come from any repository. This part shows what the page does with it.

- A link with code: [open me](javascript:alert(1)) is only text.
- A script does not show and does not run.
- A picture of another site is a link: ![a counter](https://example.com/counter.png)
- A name such as <your-name> is not a tag, so it stays.

<script>
alert('hello');
</script>

[^1]: The answer holds the number of the order, not the result. See [the answer of the service](#the-answer-of-the-service).

[^2]: The [weekly notes](simple.md) name the person.
