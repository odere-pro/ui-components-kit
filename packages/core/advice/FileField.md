---
description: "A form field where the user chooses 1 or more files to send with the form. For a file in a message to an agent, use a Composer."
tags: [advice, component]
timestamp: 2026-12-23T19:40:00Z
---

# FileField

## Use it when

- The user sends 1 or more files with a form, such as a list or an image.
- The form needs a file of a known type, such as a price list in CSV. Give the types in `accept`.
- The user has the file in an open folder. Set `dropLabel` to show a drop area.

## Use something else when

- The user can also paste the text of the file: use a TextArea.
- The user adds a file to a message for an agent: use a Composer with `attachLabel`.
- The value is a short text, such as the address of a file: use a Field.

## Needs

- A `form` with `method="post"` and `enctype="multipart/form-data"`. Without it, only the name of the file goes to the server.
- A check of the type and the size on the server. `accept` only helps the user to find the file.
- A Button with `submit`, which sends the form.
- To show an error with no new page, set `invalidLabel` and call `formMessages.setMessage(control, text)` of `@odere-pro/ui-components-kit-core`. A call with no text takes the message away.
- To use the files with no form, listen to `chooseFiles`. `event.detail.files` holds the files, and `event.detail.refused` the dropped files that do not fit.

## Accessibility

- `label` always shows and names the control. A click on it opens the window of the system.
- Write the types and the largest size in `help`. A screen reader reads it with the control.
- After a failed send, move the focus to the first invalid field.
- Write in `dropLabel` that the user can also choose a file. Not each user can drag.

## Mistakes

- A page that says nothing about a `refused` file. Show a `message` that names the file.
- A `help` that does not give the largest size. The user then learns it after a long wait.
- A form that loads again after an error and does not say that the file is gone. Ask for it again in `message`.
- `required` with no word about it in `label`. The FileField shows no mark. Write "(required)" in the label.
- A `message` with no `invalidLabel`. The error then has only the icon in front of it.
- A text for the button. It comes from the browser, in the language of the user.
