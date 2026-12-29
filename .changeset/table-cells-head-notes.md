---
'@odere-pro/ui-components-kit-css': minor
'@odere-pro/ui-components-kit-core': minor
'@odere-pro/ui-components-kit-astro': minor
'@odere-pro/ui-components-kit-svelte': minor
'@odere-pro/ui-components-kit-react': minor
---

A Table keeps each header cell and each cell of 32 characters or less on 1 line, aligns a row on its first line, and gives a row a fill on hover. The new prop `stickyHead` keeps the header row at the top of the window. In the slot `rowsContent`, a row with `data-part="detail-row"` is a note that a press on the row above opens. Write `data-short` on each short cell of the slot: `isShortCell` of the core package tells which ones.
