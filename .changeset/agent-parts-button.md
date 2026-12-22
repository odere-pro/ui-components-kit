---
'@odere-pro/core': minor
'@odere-pro/astro': minor
---

The InlineDiff, the ChangePreview, the ReviewPanel and the TaskCard compose the Button. The Astro Button has a slot `labelContent` that shows in place of the text of `label`.

Changes that break a caller:

- The behaviours `diffDecisions`, `previewDecisions`, `reviewFlow` and `taskReview` read the action of a button from `data-value`, not from `data-ui-action`.
- `reviewFlow` reads the file of a file button from `data-value`, not from `data-ui-file`.
