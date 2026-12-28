---
description: "The spec of the PartMenu: a closed list of the sections of 1 part, at the start of the part, for a page that has no room for the outline."
tags: [spec, component]
timestamp: 2026-12-28T02:02:50Z
---

# PartMenu

Bottom line: a PartMenu lists the sections of 1 part at the start of the part. It shows only when the right slot of the Frame has no column of its own.

## Purpose

- On a screen of 1266 px or more, the [Toc](Toc.md) in the right slot lists the sections. On a narrower screen, the right slot is under the main slot, so the reader does not see it. The PartMenu gives the list at the place where the part starts.
- It is a component and not a composition, because the width where it shows is a number in the style of the [Frame](Frame.md) (Q-12 of that spec). A page must not write that number again.
- It is a native `details` with a `summary`, and a `nav` with a list of [Links](Link.md) in it. It works with no script.
- The list can have 2 levels: a section, and the headings in it. A third level does not show.
- A Link moves the scroll and the focus to its section, as a Link of the Toc. The list stays open, so the reader who comes back finds it as it was.
- The PartMenu does not mark the current section. The reader who sees it is at the start of the part.
- The PartMenu holds no fixed text. It writes no `style` attribute and no inline event handler.
- Keyboard: Tab moves to the label, and Enter or Space opens the list. Tab then moves through the Links.
- Screen reader: it reads the label and if the list is open. The `nav` has its own name with the name of the part, so 2 PartMenus are not the same.
- In a Frame of 1266 px or more, the PartMenu has `display: none`. So a screen reader does not get the list 2 times.

## When to use it

**Purpose:** A closed list of the sections of 1 part, for a screen with no column for the outline.

**Intent:** The user wants to jump to a section of a long part on a small screen.

### Use it when

- A long page has Parts, and its Toc is in the right slot of a Frame. Put 1 PartMenu at the start of each Part with 3 Sections or more.

### Use something else when

- The screen has a column for the outline: use a Toc.
- The list has the parts of the page, not the sections of 1 part: use a PartNav.
- The list has actions: use a Menu.

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `details` | `root` | Holds the label and the list |
| trigger | `summary` | `trigger` | The label and a chevron, as wide as its content |
| nav | `nav` | `nav` | The landmark with the name from `navLabel` |
| list | `ul` with `role="list"` | `list` | 1 row for each section, and a list in a row for its headings |
| Link | A [Link](Link.md) | The parts of that spec | Goes to the section |

- The PartMenu has no slot.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | `string`, required | None | The visible text of the trigger, such as "On this page" |
| `navLabel` | `string`, required | None | The name of the `nav`, with the name of the part, such as "On this page: Start" |
| `items` | A list of `{ id: string, label: string, number?: string, items?: list }`, required | None | 1 entry for each section. The inner `items` have the same fields, with no list of their own |

- The items have the form of the `items` of the Toc, so a page makes them 1 time.
- Core refuses an empty text, an empty list, an `id` that is empty or holds a space or `#`, and a third level.

## States

| State | When it applies | Look and rule |
|---|---|---|
| closed | The first state | The trigger has the look of a quiet button (K-1) |
| open | The user opened it | The trigger has the ink fill (K-1). The list is 13 px under it |
| hover | The pointer is on a closed trigger | Ink at 11% (K-2) |
| focus-visible | The trigger or a Link has the keyboard focus | The 2 px ring (K-2, L-4) |
| wide screen | The Frame has 1266 px or more | It does not show (S-6, Q-1) |
| touch screen | The pointer is coarse | The trigger and each row are 55 px high (L-3, S-5) |
| print | The page prints | It does not show (C-8) |

## Tokens

The component style reads only `--ui-*` variables. The Links have the tokens of the [Link](Link.md).

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.fill.quiet`, `color.fill.quiet-hover`, `color.fill.quiet-pressed` | `--ui-color-fill-quiet`, `--ui-color-fill-quiet-hover`, `--ui-color-fill-quiet-pressed` | Ink at 7%, 11% and 15% | K-1, K-2 | The closed trigger |
| `color.text`, `color.page` | `--ui-color-text`, `--ui-color-page` | Ink and the page ground | C-1, C-2, K-1 | The label, and the ink fill of the open trigger |
| `color.focus`, `focus.width`, `focus.offset` | `--ui-color-focus`, `--ui-focus-width`, `--ui-focus-offset` | 2 px and 2 px | L-4 | The focus ring |
| `height.control`, `height.large` | `--ui-height-control`, `--ui-height-large` | 34 px and 55 px | L-3, S-5 | The least height of the trigger and of a row |
| `radius.control`, `border.width` | `--ui-radius-control`, `--ui-border-width` | 8 px and 1 px | L-4, L-5 | The corners and the edge of the trigger |
| `space.4` | `--ui-space-4` | 13 px | K-1, L-1 | The padding of the trigger, the trigger to the list, and the start of the second level |
| `font.sans`, `type.button.*`, `type.body.*` | `--ui-font-sans`, `--ui-type-button-*`, `--ui-type-body-*` | 16 px | T-1, T-2 | The label and the Links |
| `duration.hover`, `easing.hover` | `--ui-duration-hover`, `--ui-easing-hover` | 150 ms | M-3 | The fill of the trigger |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `details`, `summary`, `nav`, `ul` and `a` (WCAG 2.1.1, 4.1.2) |
| DS-2 | `color.text` on the quiet fill, and `color.page` on `color.text` (C-5) |
| DS-3 | The style uses only the variables of the section "Tokens". The width of 1266 px is a number, as in the Frame |
| DS-4 | PartMenu is in "Proposed terms". Each other term is in the vocabulary or is the plain name of an element |
| DS-5 | The trigger and each Link have the 2 px ring |
| DS-6 | The trigger is 34 px high or more, and 55 px on a touch screen (WCAG 2.5.8) |
| DS-7 | The fade of the fill stops with reduced motion (M-5) |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `label: "On this page"`, `navLabel: "On this page: Start"`, 3 items | The closed list |
| `levels` | As `default`, with 2 headings in the second item | 2 levels |

These cases are not fixtures of the core contract:

| Case | Props | What it shows |
|---|---|---|
| `inFrame` | As `default`, in a Part in a Frame of 390, 1265 and 1266 px | It shows at 390 and 1265 px, and not at 1266 px |
| `keyboard` | As `default` | Enter opens the list. Enter on a Link moves the focus to the section |

## Acceptance

- At 1265 px, the reader sees the PartMenu. At 1266 px, the PartMenu has no place in the page and no place in the accessibility tree.
- With no script, the list opens and each Link works.
- Astro, Svelte and React write the same markup.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | Closed. Under 1266 px, the right slot goes under the main slot (Frame Q-2). With a PartMenu, the page then has the outline 2 times | Owner answer, 2026-12-28: "Accept all". The page sets `rightWideOnly` on the [Frame](Frame.md) (Q-28 of that spec). The right slot then does not show under 1266 px, so the outline is there 1 time |
| Q-2 | Closed. The Toc says that the list sits at the start of the content on a phone (Toc Q-3). Does the PartMenu replace that? | Owner answer, 2026-12-28: "Accept all". Yes, for a page with Parts. The [Toc](Toc.md) keeps its rule for each other page |
| Q-3 | Closed. A Disclosure is in work in another change. It has the same trigger | Owner answer, 2026-12-28: "Accept all". The PartMenu uses the Disclosure when the library has it. Until then, it has its own trigger |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| PartMenu | component | A closed list of the sections of 1 part, at the start of the part. Do not use: MiniToc, Jump menu |
