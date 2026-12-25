---
description: "Decision record: a separate package reads Markdown into a safe tree of data, and each library draws the tree with its components."
tags: [adr, markdown]
timestamp: 2026-12-22T14:00:00Z
---

# ADR 0021: Read Markdown in its own package, into a safe tree

Bottom line: the package `@odere-pro/ui-components-kit-markdown` reads a Markdown text into a tree of plain data. The Markdown component of each library draws the tree with the components of the design system. No step makes an HTML string. This record is Accepted.

## Status

Accepted on 2026-12-22. The owner asked for a component that draws the Markdown files of any repository with the components of the library.

## Context

- A tool that turns Markdown into HTML gives plain tags. It does not give a Table, a Link or a CopyButton of the library.
- The files come from any repository. So the text is input that nobody checked, and it can hold HTML and unsafe links.
- `core` and each library package have the rule "No runtime dependency outside the workspace". A parser is such a dependency.
- The Svelte and React libraries will need the same reading (ADR 0001).

## Options

| Option | What it means | Cost |
|---|---|---|
| A | A parser that gives HTML, such as `marked`, and a sanitizer | HTML strings in each library, and no components. 2 of the parsers that we measured keep `javascript:` links |
| B | Our own parser in `core`, with no dependency | We must follow the full specification ourselves: tables, nested lists, footnotes and entities |
| C (chosen) | A package above `core` with a parser that gives a tree: `mdast-util-from-markdown` with the GitHub extensions | 4 dependencies. The parser is 3 to 65 times slower than `marked`: 37 ms for 10,000 characters on an M1 Pro, at build time |

## Decision

- `@odere-pro/ui-components-kit-markdown` is a layer between `core` and the libraries. Its dependencies are `mdast-util-from-markdown`, `mdast-util-gfm` and `micromark-extension-gfm` (MIT), and `github-slugger` (ISC).
- The tree has our own node types. The parser can change with no change in the libraries.
- The tree holds data only. HTML of the text is dropped, and its text stays. Each address passes 1 check, with a list of the protocols that are allowed.
- A picture of another site is a link until the page allows the host.
- Each library draws the tree in its own component, and a page can replace the component of a node type.
- The contract of the component is in `core`. Props that hold a function or a tree are in the library package.

## Consequences

- A package that uses `@odere-pro/ui-components-kit-astro` also installs the parser. It runs at build time or on the server, so it adds nothing to the page.
- Mermaid drawings, syntax colours and wiki links are not in the package. A page can add the first 2 with its own component.
- A cell of a Table can now hold more than text. The Table and the Link have a slot for it.
- An app that shows long texts of other people must limit the length, because the parser is slow with a very deep list.
