---
description: "The spec of VisuallyHidden: text for a screen reader only. It has no look, so it reads no look token."
tags: [spec, component]
timestamp: 2026-12-21T14:00:00Z
---

# VisuallyHidden

Bottom line: VisuallyHidden keeps a text for a screen reader and does not show it on the page.

## Purpose

- It gives a screen reader words that the page does not show.
- The library uses it for the new tab text of a Link in the state `external`. That text comes from the prop `externalHint` of the Link.
- The library uses it for the text label of an icon alone, which M-1 requires.
- It renders one `span` element. The `span` holds the value of `text`.
- The `text` can be empty, but a `text` with no value stops the build. The live region of a [CopyButton](CopyButton.md) starts with an empty VisuallyHidden, and its behaviour writes the result text into it.
- A screen reader reads the text in the reading order of the page. In a control, the text is part of the name of the control.
- It has no keyboard use. It never takes the focus.
- Never put a control or other content that can take the focus in it. The prop `text` is a string, so it cannot hold a control.
- The import source has no variant that shows on focus. This spec has none.
- The technique is behaviour, not a look: absolute position, a box of 1 px by 1 px, a negative margin of the same size, no padding, no border, `clip-path: inset(50%)`, `overflow` that clips the content, and no wrap.
- Each library takes the class name and the CSS of the technique from the CSS package only. No library writes the CSS itself. The class is `ui-visually-hidden` in `@odere-pro/ui-components-kit-css/components/visually-hidden.css`. The fixture `default` renders `<span class="ui-visually-hidden">Opens in a new tab</span>`.
- The component has no prop `id`, `aria-live` or `class`. Its `span` takes them as other attributes ([Attributes of the root](README.md#attributes-of-the-root)). A live region wraps it: the parent writes its own `span` with `aria-live` and puts the VisuallyHidden output inside. CopyButton uses this pattern.
- No wrap keeps the words apart for a screen reader in the small box.
- The 1 px box is the size of the clip box. It is not a design value. DS-3 names it as its one exception, and the drift check allows it in this file only (Q-1).
- Do not hide the text with `display: none` or with `aria-hidden`. These remove it from the screen reader too.

## Anatomy

| Part | Definition |
|---|---|
| `span` | The one element. It holds the value of `text`. The page does not show it, and a screen reader reads it. The vocabulary has no term for this part, see "Proposed terms" |

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `text` | `string` | None. The prop is required | The text that a screen reader reads |

- `text` keeps the name of the import source. It breaks no "Do not use" word. The vocabulary also uses the term text for a colour role, so "Proposed terms" gives a term for this content.

## States

| State | When it applies |
|---|---|
| None | The component is not a control. It has no `hover`, `focus-visible` or `disabled` state |

## Tokens

The style reads no `--ui-*` variable. The component shows no colour, type role, size, corner or motion. The text takes no colour and no type role, because the page does not show it.

| Token path | `--ui-*` variable | Value | Rule | Use |
|---|---|---|---|---|
| None | None | 1 px and -1 px | DS-3 | The clip box and its negative margin, raw, as the named exception of DS-3 (Q-1) |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native element is `span`. It adds no ARIA attribute, because a screen reader reads a `span` with no help. It never holds a control or content that takes the focus. The new tab text, from the prop `externalHint` of a Link, tells a screen reader user about a Link in the state `external`. The text label of an icon alone meets M-1. The check reads that a screen reader gets the text and that the page does not show it |
| DS-2 | Not applicable. The text never shows, so it has no token pair to test |
| DS-3 | The style has no colour, type role, size or corner value. The 1 px clip box and its negative margin are the one raw size, the named exception of DS-3 (Q-1) |
| DS-4 | The spec uses the approved terms VisuallyHidden, Link, `external`, `focus-visible`, `hover`, `disabled`, label and fixture. "Proposed terms" lists the one missing term |
| DS-5 | Not applicable. The component never takes the focus, so it has no focus ring |
| DS-6 | Not applicable. The component is not a pointer target |
| DS-7 | Not applicable. The component has no transition and no animation, so M-3 and M-5 add nothing |

## Fixtures

| Fixture | Props | Note |
|---|---|---|
| `default` | `text: "(opens in a new tab)"` | The new tab text of a Link in the state `external`, as in the fixture `external` of [the Link spec](Link.md) |
| `long` | `text: "(opens in a new tab) The new tab shows the full text of the document."` | A text of 2 sentences. It proves that no wrap keeps the words apart |

- Each fixture renders no style attribute and no inline event handler.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | DS-3 allows only `--ui-*` variables in a component style. The clip box is 1 px and has a negative margin of 1 px. No rule gives a token for it, because it is not a design value | A: allow the raw 1 px in this one style, and name the exception in DS-3 and in the drift check. B: read `border.width` of L-4, 1 px. It has the same value, but its meaning is a border, so one word gets 2 meanings. C: the token package adds a path for the clip box, outside the look rules, and the vocabulary gets its term. Answered A, 2026-12-22: the raw 1 px stays, as a named exception of DS-3 |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| reader text | anatomy | The text that a screen reader reads and the page does not show. The prop `text` of VisuallyHidden gives it |
