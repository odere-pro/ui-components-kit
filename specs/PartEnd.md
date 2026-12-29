---
description: "The spec of the PartEnd: the links at the end of a part, to the part before it, the part after it and its source."
tags: [spec, component]
timestamp: 2026-12-28T02:02:50Z
---

# PartEnd

Bottom line: a PartEnd gives the reader the next step at the end of a part: the part before, the part after and the source of the text.

## Purpose

- A reader who comes to the end of a long part goes on with 1 press and does not scroll back to the navigation.
- A page puts it as the last element of a [Part](Part.md), or at the end of a document that belongs to a list of documents.
- It is a component, because its order, its arrows, its names and its look are the same on each page, and no other part gives them. A Pager goes through the pages of a list of rows, not through a text.
- The root is a `nav` with an `aria-label` from the prop `label`. A page has 1 for each Part, so each label has the name of its part.
- Each link is a [Link](Link.md). "Previous" and "Next" have the name of the part that they go to, so the reader knows the place before the press (WCAG 2.4.4).
- The source is an external Link to the file of the text. It opens in a new tab.
- The first part has no "Previous", and the last part has no "Next". The place stays empty.
- The PartEnd holds no fixed text. It writes no `style` attribute and no inline event handler. It has no script.
- Keyboard: Tab moves through the Links in the order previous, next, source.

## When to use it

**Purpose:** The links at the end of a part of a text: the part before, the part after and the source.

**Intent:** The user finished a part and wants to go on, go back or correct the text.

### Use it when

- A long page has 2 Parts or more, or a document is 1 of a list with an order.
- The text has a public source that the reader can open.

### Use something else when

- The links go to the pages of a list of rows: use a Pager.
- The user goes through the steps of a form: use 2 Buttons in a ButtonGroup.
- The reader needs all parts: use a PartNav.

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `nav` | `root` | The landmark with the name from `label` |
| previous | A [Link](Link.md) | `previous` | The part before. The icon `chevron_left` is in front of its text |
| next | A [Link](Link.md) | `next` | The part after. The icon `chevron_right` is after its text |
| source | An external [Link](Link.md) | `source` | The source of the text, at the end side |

- The PartEnd has no slot. From right to left, the 2 icons change their side and their direction.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string`, required | None | The name of the `nav`, such as "After: Start" |
| `previous` | `{ href: string, label: string }` | No Link | The part before. `label` is the full text, such as "Previous: Start" |
| `next` | `{ href: string, label: string }` | No Link | The part after |
| `source` | `{ href: string, label: string, externalHint: string }` | No Link | The source. `externalHint` is the new tab text of the [Link](Link.md) |

- Core refuses an empty text or address, and a PartEnd with none of the 3 Links.

## States

| State | When it applies | Look and rule |
|---|---|---|
| default | Always | 1 row of Links with their underline (K-11) |
| hover, focus-visible | A Link has the pointer or the keyboard focus | The look of a Link (K-11, L-4) |
| narrow screen | The row is too narrow | The Links wrap, each on its own line. The source is last (L-1) |
| touch screen | The pointer is coarse | Each Link is 55 px high (L-3, S-5) |
| print | The page prints | It does not show (C-8) |

## Tokens

The component style reads only `--ui-*` variables. The Links have the tokens of the [Link](Link.md).

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `space.7` | `--ui-space-7` | 55 px | L-1 | From the text to the PartEnd: the space between groups (Q-1) |
| `space.5`, `space.3` | `--ui-space-5`, `--ui-space-3` | 21 px and 8 px | L-1 | Between 2 Links in a row, and between 2 rows |
| `size.icon.inline` | `--ui-size-icon-inline` | 16 px | M-1 | The 2 icons, 8 px from the text. No token yet (SQ-6): each icon carries its own size |
| `height.large` | `--ui-height-large` | 55 px | L-3, S-5 | A Link on a touch screen |
| `font.sans`, `type.body.*` | `--ui-font-sans`, `--ui-type-body-*` | 16 px | T-1, T-2 | The text |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `nav` with a name, and native links with a clear text (WCAG 2.4.4). The icons have `aria-hidden="true"` |
| DS-2 | `color.text` on `color.page` and `color.surface` (C-5) |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | PartEnd is in "Proposed terms". Each other term is in the vocabulary or is a plain word |
| DS-5 | Each Link has the 2 px ring |
| DS-6 | Each Link is 26 px high or more, and 55 px on a touch screen (WCAG 2.5.8) |
| DS-7 | Only the fade of the underline of a Link. It stops with reduced motion (M-5) |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `label: "After: Set up"`, `previous` "Previous: Start", `next` "Next: Use it", `source` "View source" | The 3 Links |
| `first` | As `default`, with no `previous` | "Next" at the start side |
| `last` | As `default`, with no `next` | "Previous" and the source |

These cases are not fixtures of the core contract:

| Case | Props | What it shows |
|---|---|---|
| `narrow` | As `default`, with long names, in 320 px | The Links wrap, and the page does not scroll to the side |

## Acceptance

- "Next" of a part goes to the next part and moves the focus to it. The [Toc](Toc.md) and the [PartNav](PartNav.md) then mark that part.
- Each Link has a target in the page. A test of the page checks it.
- Astro, Svelte and React write the same markup.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | Closed. A component has no outer margin (L-3). The PartEnd needs a clear space from the text above it | Owner answer, 2026-12-28: "Accept all". The [Part](Part.md) gives a PartEnd in it 55 px above |
| Q-2 | Closed. The site has the signs "←" and "→" in the text. A screen reader reads them | Owner answer, 2026-12-28: "Accept all". The 2 icons of M-2, hidden from a screen reader |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| PartEnd | component | The links at the end of a part: the part before, the part after and the source |
