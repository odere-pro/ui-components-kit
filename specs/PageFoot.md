---
description: "The spec of the PageFoot: the last row of a page, with the name of the site, the version and the date of the text, and a link to the top."
tags: [spec, component]
timestamp: 2026-12-28T02:02:50Z
---

# PageFoot

Bottom line: a PageFoot ends a page with 1 quiet row. It tells the reader which version of the text this is and how old it is.

## Purpose

- A reader of a document asks "Is this still true?". The commit and the date of the build answer it.
- A page puts 1 PageFoot as the last element of the main slot of a [Frame](Frame.md) or a [DocLayout](DocLayout.md).
- It is a component, because it has a line, a type role and a print rule of its own. A page must not write a style.
- The root is a native `footer`. In a `main`, a `footer` is not a landmark, so it needs no name.
- The build gives the version and the date. The PageFoot computes no age such as "3 days ago", because that text is false in a page that nobody builds again.
- The date is in a native `time` with a `datetime`.
- With no version, the PageFoot shows only the other parts. A build with no commit, such as a local one, does not show a false version.
- The PageFoot holds no fixed text. It writes no `style` attribute and no inline event handler. It has no script.
- Keyboard: Tab moves to the link of the version, then to the link to the top.

## When to use it

**Purpose:** The last row of a page: the name of the site, the version and the date of the text, and a link to the top.

**Intent:** The user wants to know if the text is new, and to go back to the start.

### Use it when

- A build makes the page from files, and the text can be old. Give the commit and the date.
- The page is longer than 2 windows. Give the link to the top.

### Use something else when

- The row shows what runs in an app: use a StatusBar.
- The links go to the part before and after: use a PartEnd.

## Anatomy

| Part | Element | `data-part` | Definition |
|---|---|---|---|
| root | `footer` | `root` | The row with a line above it |
| name | `span` | `name` | The name of the site |
| version | `span` | `version` | The text of `version` with its Link and its `time`. Only with `version` |
| top | A [Link](Link.md) | `top` | Goes to the start of the page |

- The PageFoot has no slot.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `name` | `string`, required | None | The name of the site or the document |
| `version` | `{ text: string, label: string, href?: string, date: string }` | No version | `text` holds `{version}` and `{date}`, such as "Built from commit {version} of {date}". `label` is the short name of the version, such as "a1b2c3d". `href` is its address. `date` is a day in the form 2026-12-28 |
| `topLabel` | `string` | No Link | The text of the Link to the top. It needs `topHref` |
| `topHref` | `string` | No value | The address of the start of the page, such as "#top" |

- Core refuses an empty `name`, a `text` with no `{version}` or no `{date}`, a `date` that is not a true day in this form, and `topLabel` with no `topHref`.
- `label` shows as it is, so the page gives a short name of 7 to 12 characters.

## States

| State | When it applies | Look and rule |
|---|---|---|
| default | Always | 1 row in the Small role and the muted colour, with a line above it (T-2, L-4, C-1) |
| narrow screen | The row is too narrow | The parts wrap, in their order (L-1) |
| hover, focus-visible | A Link has the pointer or the keyboard focus | The look of a Link (K-11, L-4) |
| touch screen | The pointer is coarse | Each Link is 55 px high (L-3, S-5) |
| print | The page prints | The name and the version show, and the Link to the top does not (C-8, Q-2) |

## Tokens

The component style reads only `--ui-*` variables. The Links have the tokens of the [Link](Link.md).

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `color.muted` | `--ui-color-muted` | Muted ink | C-1, C-2 | The text |
| `color.line`, `border.width` | `--ui-color-line`, `--ui-border-width` | 1 px | L-4 | The line above the row |
| `space.5` | `--ui-space-5` | 21 px | L-1 | The line to the text, and between 2 parts |
| `space.3` | `--ui-space-3` | 8 px | L-1 | Between 2 rows when the parts wrap |
| `height.large` | `--ui-height-large` | 55 px | L-3, S-5 | A Link on a touch screen |
| `font.sans`, `type.small.*` | `--ui-font-sans`, `--ui-type-small-*` | 13 px, line height 21 px | T-1, T-2 | The text. |

- The PageFoot has no outer margin (L-3). The parent layout gives the space above it (Q-1).

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | The native `footer`, `time` and links (WCAG 1.3.1, 2.4.4) |
| DS-2 | `color.muted` on `color.page` and `color.surface` (C-5). The line is decoration |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | PageFoot and version are in "Proposed terms". Each other term is in the vocabulary or is a plain word |
| DS-5 | Each Link has the 2 px ring |
| DS-6 | A Link is 24 px high or more (K-11), and 55 px on a touch screen (WCAG 2.5.8) |
| DS-7 | Only the fade of the underline of a Link. It stops with reduced motion (M-5) |

## Fixtures

| Fixture | Props | What it shows |
|---|---|---|
| `default` | `name: "Orders guide"`, `version: { text: "Built from commit {version} of {date}", label: "a1b2c3d", href: "#version", date: "2026-12-28" }`, `topLabel: "Back to top"`, `topHref: "#top"` | Each part |
| `noVersion` | As `default`, with no `version` | The name and the Link to the top |

These cases are not fixtures of the core contract:

| Case | Props | What it shows |
|---|---|---|
| `narrow` | As `default`, in 320 px | The parts wrap, and the page does not scroll to the side |
| `badDate` | As `default`, with `date: "2026-02-30"` | The build stops |

## Acceptance

- The `datetime` of the `time` and the text show the same day in each time zone. The component reads no clock.
- The Link to the top moves the focus to the start of the page, not only the scroll.
- Astro, Svelte and React write the same markup.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | Closed. No rule gives the space above the last row of a page | Owner answer, 2026-12-28: "Accept all". 89 px (`space.8`), as between sections. The [Frame](Frame.md) gives it to a PageFoot in its main slot |
| Q-2 | Closed. The site hides the full row in print. A paper with no version cannot tell its age | Owner answer, 2026-12-28: "Accept all". The name and the version print. The Link to the top does not |
| Q-3 | Closed. The date has the form 2026-12-28 | Owner answer, 2026-12-28: "Accept all". The text shows the `date` as the page gives it |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| PageFoot | component | The last row of a page, with the name, the version and the date of its text. Do not use: Footer, Colophon |
| version | anatomy | The part of a PageFoot with the version and the date of the text |
