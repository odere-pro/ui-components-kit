---
'@odere-pro/ui-components-kit-core': minor
'@odere-pro/ui-components-kit-astro': minor
---

A FilterBar can filter a Table that has a Button or a Link in each row.

- Write the rows in the slot `rowsContent`, and the filter values of each row in `data-values`, such as `<tr data-values="waiting">`. The specs and the facts now name this attribute.
- If no row of the table has `data-values`, the FilterBar stays hidden. Before, each chip except the first showed 0 rows.
