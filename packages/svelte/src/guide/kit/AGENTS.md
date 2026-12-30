---
description: "The guide kit: the tools that a page of the guide is made of, how to build a page with them, and the pitfalls."
tags: [svelte, storybook, design, guide]
timestamp: 2026-12-23T11:50:00Z
---

# src/guide/kit

**Bottom line:** build each page of `src/guide/pages/` with these tools. They read each colour, ratio and size from the tokens or from the live component, so a page types none of them. The package does not export the kit.

## Why

The reader of the guide is a developer. The reader needs the value, wants to copy it, and does not know the words of a designer. A typed value is wrong in 3 of the 4 looks, and it goes old when a token changes.

## How

### Build a page

1. Make the folder `src/guide/pages/<NN-name>/` with the Svelte page and its story. A long page has 1 Svelte file for each section.
2. Give the story the title `Guide/<NN Title>` and `parameters: { layout: 'fullscreen' }`. Set no `globals`, so the page follows the theme and the mode of the toolbar.
3. Write the page in the form below.
4. Look at it in the 4 looks, and at 1440, 1024 and 390 px.

### The form of a page

| Item | Rule |
|---|---|
| Goal | 1 sentence: what the page helps the reader to do |
| Words | Each word of the page that a developer does not use each day. If `words.ts` does not have it, add it with 1 plain sentence. The page shows the words in alphabetical order |
| Rules | 1 `KitRule` for each rule, with a live example for "Use" and for "Do not use" |
| Values | `KitSwatch`, `KitContrast`, `KitValue`, `KitCopy` or `KitInspect`. Never a typed value |

Copy the form from `example/KitExample.svelte`: it shows each tool on 1 page, and it is the story `Guide/00 Kit`. `KitPage` stops the render when `words` is empty, or when no `KitSection` has the id of an entry in `sections`.

### Names

- A token has 2 forms: `color.seal` or `seal` for a colour, `space.3` or `space-3` for a size. A name that does not exist stops the render.
- `kit-swatches` is the grid around the swatches. `kit-row` puts components next to each other.

### KitInspect

- It shows a piece of a component when the pointer or the focus is on it. The list "Piece" reaches the pieces that take no focus, and gives a number to pieces with the same name.
- The panel reads the look from the element that draws it. If a wrapper draws nothing, as in a Field or a Menu, the tool starts on the largest piece with a fill or a full border.
- The component still works. A Dialog that closes opens again, and the list of a Menu is always shown, because the reader must see what the page explains. After a change of a control, the list of the pieces is made again, because a mark can come or go.
- The number of a small gap is outside the component, with a line to it. The panel names the 2 pieces around the gap. "Gap outside" stops at the free space of a layout, because that space changes with the width.
- The padding includes the see-through border, because the reader sees 1 space. The panel says so.
- When 2 tokens have the same value, the panel names the one that the style of the piece uses.

### Pitfalls

- Svelte keeps a line break between 2 inline elements as a space, and a `KitSwatch` is inline. Write `/><KitSwatch` with no line break where the page must show no space.
- Give `KitRule` its examples in the snippets `useExample` and `avoidExample`. The props `use` and `avoid` are the texts below them.
- A tool of a page starts with the attachment `whileShown(bindKitTool)` on its own root. `bindKit(scope)` binds each tool below an element that no attachment has bound, so a test can give its own clipboard.
- Give `KitInspect` a Dialog without `open` and without a wrapper. The style of the kit shows the closed Dialog in the flow of the page. With `open`, it opens as a window over the page. In a wrapper it stays absolute and lies over the page.
- Give each Dialog of a page its own `id`.
- Do not name a prop `token`: the secret check of the git hook reads a long value of it as a secret.
- A style of the kit must not reach a live example. Write `>` down to the element, and never `.kit-page svg`.
- The story format takes 1 component for each file. A `component` on a story does nothing, so a second component needs a second story file.
- The kit reads `tokens.json` and the contrast function by their paths, because `@odere-pro/ui-components-kit-tokens` exports neither.

### Checks

`typed-values.test.ts` reads `src/guide/pages/` and `example/`. It fails on a typed hex code, colour function, ratio, or size in px that a token holds, and the message names the tool to use. The stories with the tag `!dev` are tests only: the sidebar does not list them.

## Files

| Path | Role |
|---|---|
| `KitPage.svelte`, `KitSection.svelte`, `page-sections.ts`, `page.css` | The frame of a page, its sections and the outline. Each `KitSection` gives its id to the page through a context, and `page-sections.ts` stops the render when an id is missing |
| `KitWords.svelte`, `words.ts`, `words.css` | The word list and its data |
| `KitRule.svelte`, `rule.css` | A rule with its 2 live examples |
| `KitSwatch.svelte`, `swatch.ts`, `swatch.css` | A colour that a click copies |
| `KitCopy.svelte`, `copy.css` | A value that a click copies |
| `KitValue.svelte`, `value.css` | A size in a sentence |
| `KitContrast.svelte`, `KitContrastHelp.svelte`, `contrast.ts`, `contrast-rows.ts`, `contrast.css` | The ratio of a pair, its limit and what it means |
| `KitInspect.svelte`, `inspect/`, `inspect.css` | The numbers on a live component: `boxes.ts` measures, `labels.ts` places the numbers, `names.ts` names a piece, `look.ts` finds the element that draws the look, `gap-text.ts` writes the text of a gap, `facts.ts` and `style-names.ts` find the tokens, `draw.ts` draws, `bind.ts` listens |
| `tokens.ts` | The value of each token in each look. `paletteNameOf` gives the name of a colour from its alias, such as `indigo` |
| `live.ts` | Finds the look of the page and follows a change of it |
| `bind.ts` | Binds each tool. A test gives it its own clipboard |
| `typed-values.ts` | Finds a typed value in a page |
| `example/` | The example page, and the components of the stories of the inspect layer |
| `Kit.stories.ts`, `KitInspect*.stories.ts`, `*.test.ts` | The tests. `KitInspectLook` compares the panel with the tokens for 7 components of its own. `KitInspectPage` checks that each inspector of page 5 starts on a piece with a look |
