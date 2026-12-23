---
description: "Gestalt and visual hierarchy principles for the design library, each with a source and an example in a component."
tags: [principles, hierarchy, layout]
timestamp: 2026-12-20T21:50:00Z
---

# Gestalt and visual hierarchy

Bottom line: use space first to make groups, then a shared box only when space is not sufficient. Show the order of importance with size, contrast and position on a column grid.

| Principle | Source | Example in a component |
|---|---|---|
| Items that are close together read as a group. Use space before lines to make groups. | [NN/g: Proximity](https://www.nngroup.com/articles/gestalt-proximity/) | In `Field`, the gap between the label and the input is smaller than the gap between 2 fields. |
| Items that look the same read as items that work the same. Keep one look for one behaviour. | [NN/g: Similarity](https://www.nngroup.com/articles/gestalt-similarity/) | The seal marks only the most important action of a page, the focus ring and one mark (C-3). Outside the agent aura (A-4), it is never decoration. |
| A shared box or background makes a group. Use one only when space is not sufficient. | [NN/g: Common region](https://www.nngroup.com/articles/common-region/) | `ToolCallCard` has a tinted box, because it is a different thing in the conversation. The text of an agent has no box. The words of the user have a ground, so they stand apart (A-3). |
| Show the order of importance with size, contrast and grouping. Check it with a squint test. | [NN/g: Visual hierarchy](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/) | `PageHeader` has one large title, a muted line of metadata, and actions with one primary action. |
| Use a column grid with fixed gutters and margins, so that items align and are easy to scan. | [NN/g: Using grids in interface designs](https://www.nngroup.com/articles/using-grids-in-interface-designs/) | The page layout has 13 columns, a gutter of 21 px and a margin of 55 px (L-2). Content keeps to the columns. |
| Clear subheadings let readers scan a page and go to the part that they need. | [NN/g: Layer-cake scanning](https://www.nngroup.com/articles/layer-cake-pattern-scanning/) | `Prose` puts more space above `h2` and `h3` than below, so each heading belongs to its section. |
