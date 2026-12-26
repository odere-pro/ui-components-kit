---
description: "Decision record: core reads the SVG of a Diagram into a safe tree with its own small reader, and each library draws the tree."
tags: [adr, components]
timestamp: 2026-12-26T02:00:00Z
---

# ADR 0033: Read the SVG of a Diagram in core

Bottom line: `core` reads the SVG of a Diagram into a tree of plain data, with a small reader and no dependency. Each library draws the tree. This record is Accepted.

## Status

Accepted on 2026-12-26. The owner asked for the diagrams of an existing site in each library, with the same look.

## Context

- A drawing with fixed light colours is too bright in the dark mode. CSS can change its colours only when the drawing is inline.
- An inline drawing from an HTML string needs `set:html` or `{@html}`. A page with Trusted Types refuses such a string in the browser.
- 2 inline drawings on a page can share an id. Then an arrow of the second drawing points to the first one.
- `core` has the rule "No runtime dependency outside the workspace".

## Options

| Option | What it means | Cost |
|---|---|---|
| A | A slot for an inline SVG, as in the Figure | Each page writes the colours, the ids and the checks again |
| B | A parser package, as for Markdown (record 0021) | A new package and a dependency for a small part of SVG |
| C (chosen) | A reader in `core` for a fixed list of elements and attributes | The reader refuses an SVG with a style or a gradient. The author must save a plain SVG |

## Decision

- `svgTree` in `core` reads the text, checks it and gives a tree. It refuses each element and attribute that is not on its list.
- The Markdown reason against an own parser does not apply: the list is short, and an unknown part stops the build.
- Each colour of the source gets a role. The tree holds the role and not the colour.
- The words of a drawing use the font of the system, because the author measured the boxes for it.

## Consequences

- A drawing with a gradient, a picture or a style needs a change of the list first.
- In a Svelte app, the reader is in the code of the browser when the page hydrates the Diagram.
- C-11 of [colour.md](../design/colour.md) holds the colours.

Back to the [index of the records](README.md).
