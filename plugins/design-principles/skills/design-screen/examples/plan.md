---
description: "Example of a full screen plan for the skill design-screen: send a reminder for an unpaid invoice."
tags: [example, design-principles]
timestamp: 2026-12-23T12:00:00Z
---

# Plan: Unpaid invoices

The request was: "Our clerks need a page to remind customers who did not pay."

- **User:** a clerk in a small company. The clerk knows the customers and does not know accounting terms.
- **Job:** a clerk sends a reminder for an unpaid invoice.
- **Moment of use:** each Monday at a desk, for about 10 minutes. Sometimes on a phone after a call.
- **Main action:** Send reminder
- **Done means:** the invoice shows "Reminder sent today", and the customer has the email.

## Content in order

| # | Item | Why the user needs it |
|---|---|---|
| 1 | Title with the count and the sum | It tells how much work there is |
| 2 | List of invoices, the most days late first | The oldest debt is the first to act on |
| 3 | For each invoice: customer, amount, days late, last reminder | These 4 facts decide if a reminder is right |
| 4 | Email preview of the selected invoice | The clerk reads the text before a customer gets it |
| 5 | Send reminder | The main action |

The invoice number and the tax are not on the screen. The clerk does not need them to decide, and they are one click away on the invoice page.

## Layout

A list on the left and the preview on the right. Space makes the groups, with no box around each invoice.

```text
Unpaid invoices: 4, 2,310 euro in total

Baker & Sons      840 euro   32 days late     To: Baker & Sons
  No reminder yet                             Subject: Invoice from 12 May
Hill Dental       610 euro   18 days late     [ text of the email         ]
  Reminder sent 9 June                        [                           ]
...                                           [Send reminder]  Edit text
```

At 320 px, the list fills the screen. A tap opens the preview as its own page with "Back to unpaid invoices" at the top.

```text
Unpaid invoices: 4
2,310 euro in total

Baker & Sons
840 euro, 32 days late
No reminder yet
```

## States

| State | What the user sees | What the user can do |
|---|---|---|
| Normal | 1 to 20 invoices, the first one selected | Select, read, send |
| Empty | "All invoices are paid. New unpaid invoices show here on the day after the due date." | Go to all invoices |
| Loading | Under 1 s: nothing. After that: grey rows in the shape of the list | Leave the page |
| Error | The list stays. In the preview: "The reminder was not sent. The mail server did not answer." | Send again, or copy the text |
| Long text | A customer name breaks to a second line. The amount does not move | The same as normal |
| Many items | From 21 invoices: a search field for the customer above the list | Search, load 20 more |
| No permission | The list with no send button, and "Only a clerk can send reminders. Ask Ana Ruiz." | Read the list |
| After the action | "Reminder sent to Baker & Sons" for screen readers too. The row shows "Reminder sent today" | Undo for 10 s, then the next invoice |

## Words

| Place | Text |
|---|---|
| Title | Unpaid invoices: 4 |
| Row | Baker & Sons, 840 euro, 32 days late |
| Main button | Send reminder |
| Second button | Edit text |
| Undo | Undo send |
| Second reminder on one day | "Baker & Sons got a reminder today at 09:12. Send the next one after 7 days." |

## Keyboard path

1. The first Tab goes to the list. The arrow keys move the selection, and the preview follows.
2. The next Tab goes to "Send reminder", then to "Edit text".
3. After a send, focus moves to the next invoice in the list. The status text is announced and focus does not jump to it.
4. In the preview page of a phone, focus starts on its title. "Back to unpaid invoices" returns focus to the same row.

## Principles

- HIE-04: one main button, and "Edit text" is a plain link.
- HIE-01: the 2 lines of an invoice are closer to each other than to the next invoice.
- USE-05: the last reminder is in the row, so the clerk does not have to remember it.
- USE-02: the mail waits 10 s on the server, so Undo is true.
- CON-06: the error says what failed and what to do, and the edited text stays.
- MOT-03: grey rows for the load, in the layout of the list.
- ACC-08: the result has `role="status"`.
- ACC-09: the list is a list box with one Tab stop.

## Open points

- Assumed: a clerk sends one reminder at a time. No clerk tried this plan yet.
- To decide: can the mail server hold an email for 10 s? The developer answers. If not, there is no Undo, and the button needs a confirmation.
