---
description: "A form field where the user adds several short texts, also new ones, and removes each one with a press. In a MultiSelect, the list is fixed."
tags: [advice, component]
timestamp: 2026-12-28T23:00:00Z
---

# TagField

## Use it when

- An item gets several short words, such as the subjects of an article or the names of a group.
- Known words exist, and a new one is permitted too. Set `suggestions`.

## Use something else when

- Only the options of a fixed list are permitted: use a MultiSelect or a CheckboxGroup.
- The user gives 1 text: use a Field. If it is often one of a known list, use an Autocomplete.
- The text has more than 1 line: use a TextArea.
- The words filter the rows of a table: use a FilterBar.
- The page only shows the words, and nobody changes them: write them as a text.

## Needs

- `addLabel`, `removeLabel`, `addedText`, `removedText` and `knownText`. The library holds no text. `{entry}` is the place of the text of the entry.
- A server that reads each value with the same name, such as `form.getAll('subject')`. With no script, the server gets 1 text with a comma between 2 entries, and splits it.
- With `suggestions`, also `emptyLabel` and `countLabel`.
- To save each change on a server first, call `preventDefault()` on `addEntry` and `removeEntry`. Then call `entryList.setEntries(root, values)` of `@odere-pro/ui-components-kit-core` with the saved list.

## Accessibility

- Enter adds the text. Backspace in an empty field moves the focus to the last entry, and a second Backspace removes it.
- A screen reader hears 1 text after each change.
- The focus moves to the next entry after a removal, and to the field when no entry is left.

## Mistakes

- A help text that does not say how to add an entry. Write it, such as "Press Enter after each subject."
- `removeLabel` with no text of the entry. Core refuses it, because each button then has the same name.
- A long text as an entry. Use a TextArea for a sentence.
