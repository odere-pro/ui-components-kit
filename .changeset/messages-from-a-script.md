---
'@odere-pro/ui-components-kit-core': minor
'@odere-pro/ui-components-kit-css': patch
'@odere-pro/ui-components-kit-astro': minor
---

A script can show an error in a form part with no new page.

- `formMessages.setMessage(control, text)` shows the message, marks the control as invalid and gives the message to a screen reader. A call with no text takes all of it away.
- It works in the Field, the TextArea, the FileField, the Select, the MultiSelect, the Autocomplete, the OptionGroup and the CheckboxGroup.
- Set `invalidLabel` on the part. With no `message`, the part now writes an empty, hidden message that the script fills.
