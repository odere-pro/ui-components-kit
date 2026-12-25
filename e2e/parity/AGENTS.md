---
description: "The outside check that the Astro and the Svelte library have the same stories and draw the same HTML."
tags: [testing, storybook, parity]
timestamp: 2026-12-24T12:54:00Z
---

# @odere-pro/ui-components-kit-parity

**Bottom line:** the only package that reads 2 libraries. It compares their output and gives no code to them. It is private and never published.

## Why

The libraries share no code, so nothing else sees a difference between them. [ADR 0028](../../docs/adr/0028-separate-libraries-equal-output.md) holds the decision.

## How

| File | Role |
|---|---|
| `src/html.test.ts` | Compares the story files, the id, the title, the story names and the HTML of each story |
| `src/story-pairs.ts` | Finds the 2 files of a story by the same path |
| `src/astro-side.ts`, `src/svelte-side.ts` | Render 1 story on the server of its framework |
| `src/same-html.ts` | Writes HTML as an outline. It sorts the attributes, gives made ids a place number, and drops comments, scripts and the white space that a browser does not show |
| `src/script-hooks.ts` | An example of Astro has a page script. The script finds an element by an `id` or a `data-` name, and Svelte needs none. This file reads these names from the 2 examples and takes them out of the outline of Astro. A name that no script reads stays |
| `src/exceptions.ts` | Lists each text that must differ, such as a code sample: the story file, the 2 texts and the reason. A text that its story does not have fails the check |

Run `pnpm --filter @odere-pro/ui-components-kit-parity run test`.

## Rules

- Do not weaken the outline to make a story pass. Correct the library.
- An exception replaces 1 text of 1 story file. It never drops an element or a story, and its reason says what differs in the framework.
- A library never imports this package.
