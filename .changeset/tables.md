---
'@odere-pro/css': minor
'@odere-pro/core': minor
'@odere-pro/astro': minor
---

Add the Table, Figure, ProgressBar, StatTiles and DataTable. The DataTable fills a Table from a CSV text at build time, shows a Badge for each known cell text and writes the filter values that a FilterBar reads. The DataTable prop `tagColumns` is now `filterColumns`, and `caption` is required. The Table takes an `id` for its `table` element, so a FilterBar can filter it.
