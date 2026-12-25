---
description: "A form field where the user chooses 1 or more files, on the native file input of the browser."
tags: [advice, component]
timestamp: 2026-12-23T19:40:00Z
---

# FileField

## Use it when

- The user sends 1 or more files with a form, such as a list or an image.

## Use something else when

- The user can also paste the text of the file: use a TextArea.
- The user adds a file to a message for an agent: use a Composer with `attachLabel`.

## Needs

- A `form` with `method="post"` and `enctype="multipart/form-data"`. Without it, only the name of the file goes to the server.
- A check of the type and the size on the server. `accept` only helps the user to find the file.
- A control that sends the form. A Button does not send it, so call `form.requestSubmit()`.
- To show an error with no new page, set `invalidLabel` and call `formMessages.setMessage(control, text)` of `@odere-pro/ui-components-kit-core`. A call with no text takes the message away.

## Accessibility

- `label` always shows and names the control. A click on it opens the window of the system.
- Write the types and the largest size in `help`. A screen reader reads it with the control.
- After a failed send, move the focus to the first invalid field.

## Mistakes

- A `help` that does not give the largest size. The user then learns it after a long wait.
- A form that loads again after an error and does not say that the file is gone. Ask for it again in `message`.
- `required` with no word about it in `label`. The FileField shows no mark. Write "(required)" in the label.
- A `message` with no `invalidLabel`. The error then has only the icon in front of it.
- A text for the button. It comes from the browser, in the language of the user.
