---
description: "Decision record: keep tokens in code first, and compatible with Figma."
tags: [adr, docs]
timestamp: 2026-12-20T21:00:00Z
---

# ADR 0004: Keep tokens in code first, and compatible with Figma

Bottom line: The file `tokens.json` in the repo is the source of the tokens. It stays in a form that Figma tools import.

## Status

Accepted on 2026-12-20.

## Context

A code-first file is reviewable, testable and versioned. A design tool as the source would put the tokens outside the checks of the repo.

## Decision

The file uses the DTCG form in the multi-set form of Tokens Studio, with three layers: primitive, semantic and component. Style Dictionary builds the CSS, JavaScript and type outputs. A contrast test and a token lint run on the file. A CI check validates the form. Token and component names match the Figma names. Figma Code Connect is a later phase.

## Consequences

- A designer edits tokens through a pull request, or through a tool that writes the file.
- A name change in a token is a change of the public API.

Back to the [index of the records](README.md).
