---
description: "Decision record: print is a third mode with its own values, chosen by the owner as option B."
tags: [adr, docs]
timestamp: 2026-12-21T13:00:00Z
---

# ADR 0018: Print is a third mode

Bottom line: the owner chose option B. Print is a third mode with its own values, next to light and dark. The owner gives each print value, and `colour.md` gets a print rule only with those values. This record is Accepted.

## Status

Accepted on 2026-12-22. The owner chose option B. This record follows [record 0017](0017-design-docs-follow-the-guide.md).

## Context

The rules of `docs/design/colour.md` give 2 modes: light mode (C-1) and dark mode (C-2). No rule gives print values. A page that a reader prints has 2 risks: dark mode would print a dark page, and the seal and the washes are not tested for print. An agent must not choose a look value, so the team asked the owner.

## Options

| Option | What it means | Cost |
|---|---|---|
| A | Print mode is out of scope for phase 3. Print uses the light values (C-1) and the light washes (C-4). The guide keeps 2 modes. | No new token. No new contrast pair. |
| B (chosen) | Print is a third mode with its own values. The owner gives each value. | The owner adds a rule with an ID to `colour.md`. The contrast table grows. A print-token code task joins the tokens stream after T-4. |

## Decision

The owner chose option B. Print is a third mode. The modes of the library are light, dark and print. No agent chooses a print value.

## Consequences

- `docs/design-system.md` already lists 3 modes: light, dark and print. It links to this record.
- `docs/design/colour.md` has no print rule yet. The owner has not given the print values. The skill `ds-design-rule` adds the print rule with its ID, and its contrast pairs, after the owner gives the values.
- Task T-15 builds the print tokens after T-3, T-4, T-9b and the print values of the owner. T-10 checks it.
- The contrast test must run in print mode. It is on the never-cut line.
- The owner can change the decision later. A later record replaces this record and marks it `Superseded`.

Back to the [index of the records](README.md).
