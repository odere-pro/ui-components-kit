---
description: "Decision record: each package has the name of the kit in front, and the packages share 1 version."
tags: [adr, docs]
timestamp: 2026-12-25T13:45:00Z
---

# ADR 0029: Name each package after the kit and give all of them 1 version

Bottom line: each package has the name `@odere-pro/ui-components-kit-<folder>`. The public packages share 1 version, and the 2 library plugins follow its major and minor number.

## Status

Accepted on 2026-12-25. The owner saw the first names on npm and found that they did not look related to `ui-components-kit`.

## Context

The scope `@odere-pro` holds each project of the owner, not only this kit. A name such as `@odere-pro/core` does not tell which project it belongs to, and it takes that name from each later project. The packages were on npm for less than 1 day, only as version 0.0.0, so no user had them.

Each package had its own version. A user could not see which `css` fits which `astro`, or which plugin fits which package.

## Options

| Option | What it means | Cost |
|---|---|---|
| A | Keep `@odere-pro/<folder>` and name the kit in the descriptions | No change of the code. The names stay unclear |
| B | The short prefix `ui-` | Short imports. The name of the kit is still missing |
| C (chosen) | The prefix `ui-components-kit-` | Long imports. Each name tells the kit and the part |
| D | Only 2 packages, with the shared parts inside each library | 2 names. The shared parts are on npm 2 times, and an app with both libraries loads both copies |

## Decision

- The name of a package is `@odere-pro/ui-components-kit-` and the name of its folder. This is also the rule for the private packages `test-kit` and `parity`, so a script can make the name from the folder.
- The folders keep their short names.
- The group `fixed` in `.changeset/config.json` holds each public package. The list `ignore` holds the private ones. `scripts/release.test.mjs` fails when a package is missing.
- The first release has all 7 packages: the 2 libraries and the 5 base packages that both use.
- The plugins `astro-kit` and `svelte-kit` have the same major and minor number as the packages. A fix of a plugin alone changes only its patch number.
- The plugins `design-principles` and `storybook-kit` keep their own versions, because they do not read the packages.

## Consequences

- A user reads 1 number to know that the packages and the plugin fit.
- A package with no change also gets a new version in each release.
- The version of the first release follows `astro-kit`, which had 0.3.3. A version cannot go down.
- An older record names a package with its new name, because a script changed each file.

Back to the [index of the records](README.md).
