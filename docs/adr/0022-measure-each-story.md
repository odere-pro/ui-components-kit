---
description: "Decision record: a check that opens each story of the static Storybook in Chromium and measures it, with no expected values for each story."
tags: [adr, testing, storybook]
timestamp: 2026-12-22T14:30:00Z
---

# ADR 0022: Measure each story of the static Storybook

Bottom line: a command opens each story of the static Storybook and looks for faults that are wrong in each component. It is the eighth test layer. This record is Accepted.

## Status

Accepted on 2026-12-22. The owner asked for a check that each component renders correctly. This record adds 1 layer to [record 0020](0020-test-layers-and-known-faults.md).

## Context

The story tests and the image tests were green, and the owner still saw components that looked wrong. The tests open each story in a new page. A person goes from story to story in 1 page. There, 177 of 197 stories looked different from a new page, because a width, a direction or a print mode of the story before stayed. Forced colours hid the label of each pressed Button, and no computed value showed it.

## Options

| Option | What it means | Cost |
|---|---|---|
| A | Add a check to the story of each component. | 197 stories need it, and the next story can miss it. |
| B | Add more baseline images: more widths, both themes, forced colours. | 16 or more images for each story, and a wrong baseline still passes. |
| C (chosen) | Measure each story of the index in the static Storybook. | A measure sees only the faults that it knows. |

## Decision

- `packages/astro/measure/` holds the check, and `make test measure` runs it. Its `AGENTS.md` lists each measure and its limit.
- It reads the static build, because the published site uses that build.
- 1 test plants a fault of each sort, so a measure that finds nothing fails.
- CI runs it when the package or one of its sources changed. It is not in `make check`: it needs a build of Storybook and about 2 minutes.

## Consequences

- A new story is in the check with no extra work.
- A new library needs the same folder. Move the measures to `test-kit` then.
- The check runs in Chromium only.

Back to the [index of the records](README.md).
