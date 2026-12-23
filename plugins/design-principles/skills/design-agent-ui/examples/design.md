---
description: "Example of a design of the skill design-agent-ui: an agent that checks and pays invoices."
tags: [example, design-principles]
timestamp: 2026-12-23T12:00:00Z
---

# Agent interface: Invoice agent

The request was: "Our agent reads the invoices of suppliers, files them and pays them. How does the user stay in control?"

- **User and job:** a bookkeeper gives the agent the new invoices of the week.
- **A mistake costs:** a payment to the wrong account, which the bank does not send back.
- **Length of a run:** 10 to 40 invoices, 3 to 10 minutes.

## Actions

| Action | What it changes | Cost | Who sees it | Way back | Control |
|---|---|---|---|---|---|
| Read an invoice | Nothing | None | Nobody | Not necessary | Run at once |
| File an invoice | The folder of the invoice | None | The team | Move it back | Run with Undo |
| Set the due date | One field | None | The team | The old value is kept | Run with Undo |
| Ask the supplier a question | An email goes out | None | The supplier | None | Approval |
| Pay an invoice | Money leaves the account | The amount | The supplier | None | Approval |

## Moments

### Start

"I read, file and prepare payments for supplier invoices. I cannot change a supplier's bank account." Below it, 2 prompts: "Process the 14 new invoices" and "Show what is due this week".

### Plan

- "1. Read 14 invoices. 2. File them. 3. Set the due dates. 4. Prepare payments for your approval."
- Step 4 has the mark "Waits for you".
- Buttons: "Start" and "Change plan".

### Work

- One line for the current step: "Reading invoice 6 of 14: Baker & Sons".
- Done steps are above it with a check mark and the time. Planned steps are below it in muted text.
- Each tool call is one row: "Read invoice, 1.2 s". A click opens the input and the output.
- "Stop" stays at the right end of the message field. After a stop: "Stopped after invoice 6. The 6 filed invoices stay filed." Buttons: "Continue" and "Undo filing".
- The user can close the page. The run continues, and the tab title shows "6 of 14".

### Approval

- One list for all payments, not 14 questions: "Pay 12 invoices, 8,420 euro in total, from account Main".
- The unusual ones are first, open and with the reason: "Hill Dental, 2,900 euro. The bank account is new since last month."
- Each row has a check box and opens the invoice next to the amount that the agent read.
- Buttons: "Pay 12 invoices" and "Pay none". When the user takes a row out, the count and the sum on the button change.
- If an amount changes after the approval, that row goes back to the list.

### Result

- "12 invoices paid, 8,420 euro. 2 wait for you." The 2 are links.
- Each amount links to its place in the invoice. If the agent did not find a due date, the row says "No due date in the invoice".
- Each field that the agent filled has the label "Filled by the agent" until a person edits or confirms it.
- Buttons: "Undo filing" for the folders. For a payment, the row says "Paid. The bank cannot take it back."

### Failure

- "The bank did not answer. 7 of 12 invoices are paid. 5 are not paid."
- The 5 are in a list, so nobody pays one of the 7 again.
- Buttons: "Try the 5 again" and "Download the 5 as a bank file".

## Keyboard and screen reader

- The message list has `aria-busy="true"` during the stream. At the end, a screen reader says "Done. 12 invoices wait for your approval."
- Escape in the message field stops the run, and the button shows "Stop, Esc".
- The approval list is announced. Focus stays where the user is, and a link "Go to the approval" is the next Tab stop.
- In the list, Tab goes to each check box, and then to "Pay 12 invoices".

## Principles

- AGT-05: only the 2 actions with no way back wait for approval.
- AGT-06: filing and dates run with Undo, so the approval stays rare and gets read.
- AGT-09: no percentage for confidence. The reason next to an unusual payment helps the decision.
- AGT-10: the failure separates the paid invoices from the open ones.
- MOT-02: a count with Stop, because a run takes more than 10 s.
- CON-04: the button has the action, the count and the sum in view.

## Open points

- Assumed: the product keeps the old folder and the old date of each invoice.
- To decide: from which amount does a second person approve? The head of finance answers.
- The agent code must refuse a payment with no approval. This design does not do that.
