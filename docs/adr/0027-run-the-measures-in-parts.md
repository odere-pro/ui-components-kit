---
description: "Decision record: the story measures stay in Vitest and run in parts, each story loads only its own HTML, and CI splits each long job."
tags: [adr, testing, storybook]
timestamp: 2026-12-24T01:10:00Z
---

# ADR 0027: Run the measures in parts, in Vitest

Bottom line: the story measures stay in Vitest. Each test file runs in parts, each story loads only its own HTML, and CI gives each part its own job. This record is Accepted.

## Status

Accepted on 2026-12-24. The owner asked for faster checks, with the same checks on a machine and in CI. This record adds to [record 0022](0022-measure-each-story.md).

## Context

The measures of 694 stories passed the limit of 20 minutes in 1 CI job. With 4 shards, 1 job still needed 11 minutes, because Vitest shards whole files and 1 file held each story. The largest cost was not the measure. A static Storybook keeps the HTML of all stories in 1 file of 19 MB, and each story loaded all of it.

## Options

| Option | What it means | Cost |
|---|---|---|
| A | Move the measures to Playwright Test, which shards single tests with `fullyParallel`. | On 64 stories it took 16 to 20 s, and Vitest in 4 parts took 11 to 16 s. A worker opens 1 story at a time and also waits while Storybook waits. |
| B | Use the test runner of Storybook. | It does not work with Storybook 11. |
| C | Measure in the story tests of the Vitest addon. | They do not read the static build, which record 0022 asks for. |
| D (chosen) | Keep Vitest, and run each file as some projects that share the stories. | A small sequencer gives each project to the shard with the least work. |

## Decision

- 1 Vitest project is 1 part of a test file. `--shard` then splits the parts, with the same command on a machine and in CI.
- The test server answers with the HTML of the asked story only. 1 test compares that answer with the whole file, and the walk still loads the whole file.
- A direction of the walk is never cut into parts. A story can change a story that comes much later.
- A check that no test reads does not run: axe stays off in the forced colours test and in the first load of the walk.
- CI splits each long job: the measures in 4 parts, the tests in 2, the images by mode, the fixture app by browser. `make` on a machine runs all of them in 1 call.

## Consequences

- A new story goes to a part with no extra work.
- When 1 part is too slow, make more parts in `packages/astro/measure/vitest.config.ts`, and more jobs in `ci.yml`.
- The HTML file of the static Storybook grows with each story. The published site has the same cost, and this record does not repair it.

Back to the [index of the records](README.md).
