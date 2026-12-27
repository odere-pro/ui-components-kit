---
description: "The spec of the ErrorSummary: a Callout at the top of a form with the count of the errors and 1 link to each field."
tags: [spec, component]
timestamp: 2026-12-27T17:30:00Z
---

# ErrorSummary

Bottom line: an ErrorSummary sits at the top of a form and lists each error with its full text. Each link goes to its field. With 0 errors it is not there.

## Purpose

- A long form hides its errors under the edge of the screen. The user reads each error and its answer in one place, then goes to the field (Web Content Accessibility Guidelines (WCAG) 3.3.1, 3.3.3).
- Each field still shows its own message (K-4). The summary does not replace it.
- The app gives the words: the count in `label`, and the name of the field and its message in `errors`.
- For a request that failed, use an [ErrorNote](ErrorNote.md). For a note in a text, use a [Callout](Callout.md).

### Why it is a component

- It has the look of the [Callout](Callout.md) and uses its style. A Callout alone needs a list, links, a search for each field and 2 moves of the focus from each app. The ErrorSummary needs 1 line.
- A Callout has the role `note`, which is for a text at the side. The summary is a `group`, because it is a part of the form.

### Where the focus goes

After a send with errors, the focus goes to the summary. The summary is not a live region.

- The user pressed a button, and the next step is in the summary. With the focus there, the next Tab goes to the first link. A message that is only said leaves the user on the button at the end of the form.
- A screen reader reads the name of the group when it gets the focus: "Error: 2 fields need a change". With `role="alert"` too, it reads the text 2 times.
- WCAG 4.1.3 asks for a status role only for a message that does not take the focus. So the summary meets it with no role. The order of the focus follows the task (WCAG 2.4.3).
- The WAI-ARIA Authoring Practices have no pattern for a summary of errors. They permit `tabindex="-1"` on an element that a script gives the focus.

The rules of the move:

- The summary listens to the `submit` event of the form around it. After the event, it waits until the page shows the errors. An answer of a server can come later.
- When a server checks the form, the page gives an empty `errors` at the send, and the new errors after the answer. With the old errors still there, the focus goes to them at once.
- If the user writes in the form or moves the focus before the errors come, the focus stays there.
- The focus does not move when the page changes the errors with no send, for example while the user corrects a field.
- A second send with the same errors moves the focus again.
- The browser sends no `submit` event when its own check stops the form. So the form has `novalidate`, and the app checks each field.
- With no form around the summary, or for a send with no `submit` event, the page calls `errorLinks.focusSummary(root)` of the core package.
- When a server renders the page again with errors, give the root `autofocus`. In React, the name is `autoFocus`, and it works only in HTML from a server.

### Where a link goes

- `name` is the native `name` of the control. The link gives the focus to the control with this name in the form. In an [OptionGroup](OptionGroup.md), it is the option that is on, or the first one. In a [CheckboxGroup](CheckboxGroup.md), it is the first box that is on, or the first one. In a [MultiSelect](MultiSelect.md), it is the button.
- The page scrolls until the full part shows, with its label.
- `name` can also be an `id` on the page. With no script, the browser follows the link to the `id`, so give the part an `id` equal to its `name`.

### Other facts

- In Astro, a script shows the errors with `errorLinks.showErrors(root, { label, errors })` of the core package. In Svelte and React, the page gives the props again.
- Keyboard: Tab goes from the summary to each link. Enter goes to the field.
- The ErrorSummary writes no `style` attribute and no inline event handler. It holds no fixed text.

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `div` with `role="group"` | `root` | The line of the Callout, and the target of the focus (`tabindex="-1"`). Its name is the title. `hidden` with 0 errors |
| title | `p` | `title` | The icon `error_circle` at 16 px and the text of `label` |
| list | `ul` | `list` | 1 item for each error. Each item holds a [Link](Link.md) |

- A long text wraps. The icon stays at the first line.
- The ErrorSummary has no slot.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string`, required | None | The word "Error" and the count, such as "Error: 2 fields need a change" (K-5) |
| `errors` | Array of `{ name, text }`, required | None | The errors, in the order of the form. An empty array hides the summary |
| `errors[].name` | `string`, required | None | The native `name` of the control, or the `id` of a part |
| `errors[].text` | `string`, required | None | The name of the field and its full message |

- An attribute that is not a prop goes to the root. See [Attributes of the root](README.md#attributes-of-the-root).
- The ErrorSummary sends no event of its own.
- Core refuses an empty `label`, an empty `name` and an empty `text`.

## States

| State | When it applies | Look and rule |
|---|---|---|
| default | 1 error or more | The Callout with its list (K-5) |
| hidden | 0 errors | Not on the page and not for a screen reader (K-5) |
| focus-visible | The summary or a link has the focus | The 2 px ring in `color.focus`, 2 px outside (L-4) |

## Tokens

The look of the block comes from the style of the [Callout](Callout.md), and the look of a link from the [Link](Link.md). The own style reads these variables.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `space.1` | `--ui-space-1` | 3 px | K-5, L-3 | Between 2 links |
| `width.measure` | `--ui-width-measure` | 672 px | L-2 | The widest line of a link |
| `color.focus`, `focus.width`, `focus.offset` | `--ui-color-focus`, `--ui-focus-width`, `--ui-focus-offset` | 2 px and 2 px | L-4 | The focus ring of the summary |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | A `div` with `role="group"` and a name from its title, a native `ul` and native links (WCAG 1.3.1, 2.4.4, 3.3.1, 4.1.2). `role="list"` keeps the list for Safari, which drops it with no marker |
| DS-2 | The pairs of the Callout and the Link: `color.text` on the page is 17.66 and 16.44 to 1 (C-5) |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | ErrorSummary, Callout and Link are terms of the vocabulary |
| DS-5 | The 2 px ring in `color.focus` around the summary and around a link (L-4) |
| DS-6 | A link is 26 px high, and 2 links are 3 px apart. This meets the 24 by 24 px of WCAG 2.2 criterion 2.5.8 |
| DS-7 | No motion of its own. The smooth scroll of the page stops with reduced motion (M-5) |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `label: "Error: 2 fields need a change"`, 2 errors | The count and 2 links |
| `one` | `label: "Error: 1 field needs a change"`, 1 error | 1 link |
| `none` | `label: "Error: 0 fields need a change"`, `errors: []` | Nothing: the summary is hidden |
| `long` | `label: "Error: 5 fields need a change"`, 5 errors | A text that wraps |

## Questions to the owner

No question is open. The owner chose option A, a list with the full texts, on 2026-12-27 with "Implement all" (K-5).
