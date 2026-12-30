---
description: "The index of the UX patterns and the rules for a pattern."
tags: [readme, patterns]
timestamp: 2026-12-21T21:00:00Z
---

# Patterns

Bottom line: a pattern shows how to join components and layouts for one task of the user. Each pattern has a `## Do` list and a `## Don't` list. A pattern makes no look choice: the specs and `docs/design/` give each value.

## Index

| Pattern | Use it to | Specs it joins |
|---|---|---|
| [filter-a-table.md](filter-a-table.md) | Let the user show the rows of one value of a large table | FilterBar, DataTable, Table, Badge |
| [document-page.md](document-page.md) | Build a document, a guide or a settings page | DocLayout, Frame, Part, Section, Kicker, PartNav, Toc, PartMenu, PartEnd, PageFoot |
| [live-docs.md](live-docs.md) | Build the documentation site of a project, with facts from its code | Frame, SearchDialog, PartNav, ProgressBar, PageTitle, CardGrid, Card, Part, Section, Toc, PageFoot |
| [app-screen.md](app-screen.md) | Build a screen of an app: navigation, title, figures and rows | Frame, AppNav, PageTitle, StatTiles, FilterBar, DataTable, EmptyState, ErrorNote |
| [agent-chat.md](agent-chat.md) | Let a person write to an agent, see it work and decide on 1 change | ChatBubble, ProvenanceBadge, WorkSummary, ProgressLog, Composer, ChangePreview |
| [agent-task-view.md](agent-task-view.md) | Let a person see the tasks of an agent and review each change once | TaskCard, AgentState, ReviewPanel, InlineDiff, ProgressLog, WorkSummary |

## Rules for a pattern

- The file name is the task of the user, in lower case with hyphens.
- The pattern uses the terms of [the vocabulary](../standard/vocabulary.md) and links each spec it uses.
- The pattern has exactly one heading `## Do` and one heading `## Don't`.
- A choice that no rule gives is an open question of a spec. The pattern points to it and makes no choice.
- A pattern that joins components on a page names its test. [Test a component](../guides/test-a-component.md) tells where it goes.
- Each pattern has a page in `packages/astro/examples/patterns/` with the same file name. The build of the Astro package puts the text and the page in the facts for agents ([ADR 0024](../adr/0024-component-facts-in-the-packages.md)).
- The pattern never names the import source.
