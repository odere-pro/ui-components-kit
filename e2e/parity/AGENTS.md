---
description: "The outside check that the Astro, the Svelte and the React library have the same stories and draw the same page."
tags: [testing, storybook, parity]
timestamp: 2026-12-24T12:54:00Z
---

# @odere-pro/ui-components-kit-parity

**Bottom line:** the only package that reads more than 1 library. It compares their output and gives no code to them. It is private and never published.

## Why

The libraries share no code, so nothing else sees a difference between them. [ADR 0028](../../docs/adr/0028-separate-libraries-equal-output.md) holds the decision.

## How

| File | Role |
|---|---|
| `src/html.test.ts` | Astro against Svelte: compares the story files, the id, the title, the story names and the HTML of each story |
| `src/react.test.ts` | Astro against React: the same comparison |
| `src/story-pairs.ts` | Finds the 2 files of a story by the same path |
| `src/astro-side.ts`, `src/svelte-side.ts`, `src/react-side.ts` | Render 1 story on the server of its framework |
| `src/same-html.ts` | Writes HTML as an outline. It sorts the attributes, gives made ids a place number, and drops comments, scripts and the white space that a browser does not show |
| `src/script-hooks.ts` | An example of Astro has a page script, in `example/` or in `stories/`. The script finds an element by an `id` or a `data-` name, and Svelte needs none. This file reads these names from the 2 examples and takes them out of the outline of Astro. A name that no script reads stays |
| `src/exceptions.ts` | Lists each text that must differ, such as a code sample: the story file, the 2 texts and the reason. A text that its story does not have fails the check |
| `src/react-exceptions.ts` | The same for React, and the stories that wait for a component. The list of waiting stories must be empty when React is public |
| `src/react-guide-exceptions.ts` | The texts of the guide pages that name the framework or show its code. `ownMarkup` lists the 3 example stories whose HTML differs, because a React app keeps the state in React. The check fails when a listed story becomes equal |
| `src/pages/` | Compares the look and the accessibility tree of each React story with Astro in Chromium |
| `src/walk/` | Uses each story of the 3 libraries with the keyboard and the mouse, and compares each step |
| `src/images/` | Compares the baseline images of Astro and Svelte |

Run `pnpm --filter @odere-pro/ui-components-kit-parity run test`.

## Rules

- Do not weaken the outline to make a story pass. Correct the library.
- An exception replaces 1 text of 1 story file. It never drops an element or a story, and its reason says what differs in the framework. The list `ownMarkup` holds the only stories with their own HTML. `src/pages/` still compares their look.
- A library never imports this package.
- A test has 30 s. One drawing of a large screen takes about 1 s alone, but over 5 s when the story tests of 3 libraries run at the same time. The limit finds a test that hangs. It does not measure the speed.
