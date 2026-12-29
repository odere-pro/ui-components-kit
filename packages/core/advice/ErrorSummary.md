---
description: "All errors of a form in 1 block at its top, with a link to each field. Each field still shows its own error."
tags: [advice, component]
timestamp: 2026-12-27T17:30:00Z
---

# ErrorSummary

## Use it when

- A form can have more than one error, or a field with an error can be out of view.
- The user sent a long form, and the first error is under the edge of the screen, such as a wrong address.

## Use something else when

- One field has an error: also show it at the field, with the `message` of the Field.
- A request or a run failed: use an ErrorNote.
- A text needs a note or a warning: use a Callout.

## Needs

- A `form` around it with `novalidate`. The browser then sends the `submit` event, also when a field is empty.
- A check of each field in the page or on the server. The ErrorSummary checks nothing itself.
- A message at each field too. The summary only lists them.
- To show the errors with no new page, a script that calls `errorLinks.showErrors(root, { label, errors })` of `@odere-pro/ui-components-kit-core`.

## Accessibility

- After a send with errors, the focus goes to the summary, and a screen reader reads the `label`. Do not move the focus yourself.
- A link gives the focus to its field. It finds the control by its `name`.
- The focus stays where the user went before a late answer. It stays in the field while the user corrects it, also when the list changes.
- When a server renders the page again with errors, give the ErrorSummary `autofocus` (`autoFocus` in React).

## Mistakes

- A `label` with no word for an error, such as "2 fields". Write "Error: 2 fields need a change".
- A `text` with no name of the field, such as "This is required". Write "Name: Give the store a name."
- A `name` that no control of the form has. The link then goes nowhere.
- A form with no `novalidate` and with `required` fields. The browser stops the send, and the summary never shows.
- Old errors that stay while a server checks the form again. The focus then goes to the old errors, and not to the new ones. Give an empty `errors` at the start of the send, then the new ones.
- `role="alert"` around it. A screen reader then reads the text 2 times.
