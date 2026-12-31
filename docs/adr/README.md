---
description: "The index of the architecture decision records of the design library."
tags: [docs, readme]
timestamp: 2026-12-20T21:00:00Z
---

# Architecture decision records

Bottom line: this folder holds one record for each decision of the project. Read a record to learn what the team decided, why and what follows. A decision that must last goes here.

## Records

| Record | Decision | Status |
|---|---|---|
| [0001](0001-three-native-implementations.md) | Build each component three times, natively | Accepted |
| [0002](0002-storybook-per-library.md) | Use one Storybook 11 for each library | Accepted |
| [0003](0003-import-everything-astro-first.md) | Import everything from the import source, Astro first | Accepted |
| [0004](0004-code-first-tokens.md) | Keep tokens in code first, and compatible with Figma | Accepted |
| [0005](0005-manual-release.md) | Release by hand first, with a changelog from day one | Superseded in part by 0031 |
| [0006](0006-self-hosted-visual-regression.md) | Run visual regression in CI, with no hosted service | Accepted |
| [0007](0007-own-skills-and-agents.md) | Ship the skills and agents of the project in the repo | Accepted |
| [0008](0008-affected-only-checks.md) | Run only the checks that a change touches | Superseded in part by 0035 |
| [0009](0009-own-vocabulary-and-design-standard.md) | Keep one vocabulary and one UX and UI design standard | Accepted |
| [0010](0010-design-from-references.md) | Design the look from collected references and principles | Accepted |
| [0011](0011-owner-in-the-loop-for-references.md) | Keep the owner in the loop for each reference | Accepted |
| [0012](0012-guides-collected-in-docs.md) | Collect the guides in docs, with one index | Accepted |
| [0013](0013-agent-team-with-state-in-files.md) | Work with a team of agents, with state in files and fresh sessions | Accepted |
| [0014](0014-vocabulary-as-data-checked-on-changed-lines.md) | Keep the vocabulary as data and check the changed lines | Accepted |
| [0015](0015-skills-and-agents-with-evals.md) | Give each skill and agent eval cases, a template and examples | Accepted |
| [0016](0016-ink-and-light-direction.md) | Use the direction One field of light from board R-7 | Accepted |
| [0017](0017-design-docs-follow-the-guide.md) | Keep the design rules in the order of the guide | Superseded in part by 0023 |
| [0018](0018-print-mode.md) | Make print a third mode with its own values (option B) | Accepted |
| [0019](0019-make-groups-and-commands.md) | Call each make target as a group and a command | Accepted |
| [0020](0020-test-layers-and-known-faults.md) | Test in 7 layers, and prove the tests with known faults | Accepted |
| [0021](0021-markdown-package-with-a-safe-tree.md) | Read Markdown in its own package, into a safe tree | Accepted |
| [0022](0022-measure-each-story.md) | Measure each story of the static Storybook | Accepted |
| [0023](0023-guide-in-storybook-order.md) | Order the guide and the rules from the layout to the specific parts | Accepted |
| [0024](0024-component-facts-in-the-packages.md) | Ship the component facts in the packages, and keep the agent plugins in their own repo | Accepted |
| [0025](0025-one-repo-for-the-library-and-the-plugins.md) | Keep the library and the plugins in one repo | Superseded by 0026 |
| [0026](0026-the-plugins-have-their-own-repo.md) | Give the plugins their own repo, ui-components-marketplace | Accepted |
| [0027](0027-run-the-measures-in-parts.md) | Run the measures in parts, in Vitest | Accepted |
| [0028](0028-separate-libraries-equal-output.md) | Keep the libraries separate and compare what they draw | Accepted |
| [0029](0029-package-names-and-one-version.md) | Name each package after the kit and give all of them 1 version | Accepted |
| [0030](0030-component-folder-and-code-to-copy.md) | Keep all files of a component in its folder, and show code to copy in each story | Accepted |
| [0031](0031-a-tag-starts-the-release.md) | Start a release with a version tag | Accepted |
| [0032](0032-bind-the-svelte-form-controls.md) | Let an app bind the value of a Svelte form control | Accepted |
| [0033](0033-ids-of-a-text-in-react.md) | Keep the ids of 2 Markdown texts apart in React | Accepted |
| [0034](0034-react-uses-the-images-of-astro.md) | Compare the React stories with the images of Astro | Accepted |
| [0035](0035-light-checks-before-a-push.md) | Run only the light checks before a push | Accepted |
| [0036](0036-webkit-tests-in-the-playwright-image.md) | Run the WebKit tests in the image of Playwright | Accepted |

## Rules for a record

- Each record starts with front matter: a description, tags and a timestamp.
- Each record has the same 4 sections as [record 0001](0001-three-native-implementations.md).
- A new record takes the next number. An old record is never deleted: a new record replaces it and marks the old record as `Superseded`.
- A record never names the import source. Write "the import source".
- This index lists each record. `make docs all` checks each link.

Back to the [guides](../README.md).
