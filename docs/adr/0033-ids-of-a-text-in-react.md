---
description: 'Decision record: the React library keeps the ids of 2 Markdown texts on 1 page apart with a context and a list in the browser.'
tags: [adr, react]
timestamp: 2026-12-26T16:05:00Z
---

# ADR 0033: Keep the ids of 2 Markdown texts apart in React

Bottom line: a context gives the first render the ids of the earlier texts. After the commit, a list for each document gives each text its final prefix.

## Status

Accepted on 2026-12-26.

## Context

- The [spec of the Markdown](../../specs/Markdown.md) says that 2 texts on 1 page share no id. A later text with an id of an earlier text gets a prefix such as `text-2-`.
- A text with a `tree` keeps its ids, and they do not count. A text with `idPrefix` keeps its prefix, and its ids count.
- React has no store for 1 request on the server. A list in a module on the server mixes the ids of 2 requests.
- [Record 0028](0028-separate-libraries-equal-output.md) asks for HTML equal to Astro.

## Options

| Option | What it means | Cost |
|---|---|---|
| A (chosen) | A context for the first render, plus a list in the browser | A page with no context can have an id 2 times until the script runs |
| B | The app gives `idPrefix` to each later text | The component does not keep the rule of the spec. A missed prefix gives a wrong link |
| C | Each text gets a prefix from `useId` | Each id differs from Astro, and a link of the page to a place in a text does not work |

## Decision

- `PageTexts` gives a `Map` from the `useId` of a text to its ids. A `PageTexts` inside another uses the `Map` of the outer one. `Frame` puts `PageTexts` around its content, so `DocLayout` has it too.
- In the first render, a text reads the ids of the entries before its own entry and takes a free prefix. With no context, the prefix is `idPrefix` or an empty string.
- After the commit, a list for each `Document`, in a `WeakMap`, holds the texts in the order in which they came. It gives each text its prefix before the browser paints.
- A change of `text`, of `idPrefix` or from `text` to `tree` keeps the place of the text. When a text leaves, the other texts get their prefixes again.
- No code of a render or of the server uses a list in a module.

## Consequences

- 2 requests on the server share no id and no list.
- The code to copy of a story holds its own `PageTexts`. So the context is under a `Symbol.for` key, and the copy shares it with the package.

There are 3 known limits:

1. The server HTML with no Frame can have the same id 2 times until the script runs. A page with no Frame gives `idPrefix` to the second text.
2. 2 texts in 2 `Suspense` borders can draw in another order on the server than in the browser. Give each one its `idPrefix`.
3. `resolve` and `components` hold functions, so a Server Component cannot give them. The part of the app that gives them starts with `'use client'`.

Back to the [index of the records](README.md).
