---
'@odere-pro/ui-components-kit-astro': minor
---

The first release: the Astro components of the design library.

- Controls and text: Button, CopyButton, ModeSwitch, Link, Badge, Kicker, Lead and VisuallyHidden.
- Data: Table, DataTable, FilterBar, Figure, ProgressBar, StatTiles, BarChart, BulletChart and Legend.
- Page layouts: Frame, DocLayout, Part and Section, with Toc and PartNav.
- Parts for work with an agent: AgentLabel, AgentState, ProvenanceBadge, ToolCallCard, ProgressLog, WorkSummary, InlineDiff, ChangePreview, ReviewPanel and TaskCard.
- Each component passes the attributes that are not props, such as `id`, `class`, `data-*` and `aria-*`, to its root.
- The build stops with a message when the props of a component have a problem.
- The ids that the components make are the same in each build.
