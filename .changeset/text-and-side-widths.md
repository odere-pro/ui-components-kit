---
'@odere-pro/ui-components-kit-tokens': minor
'@odere-pro/ui-components-kit-css': minor
'@odere-pro/ui-components-kit-core': minor
'@odere-pro/ui-components-kit-astro': minor
'@odere-pro/ui-components-kit-svelte': minor
'@odere-pro/ui-components-kit-react': minor
---

Body text takes the full width of its content in a Part, a Section, a DocLayout and a Markdown. It had a limit of 672 px. To keep that limit, set `--ui-width-text: var(--ui-width-measure)` on the element around your content. A lead, the text of a Dialog and a Toast keep the limit.

The side columns of a Frame and a DocLayout start wider: 277 px on the left and 307 px on the right. They had 248 px and 198 px. A width that the user chose stays.

New tokens: `--ui-width-text`, and 4 colours for the parts of a code block: `--ui-color-code-option`, `--ui-color-code-name`, `--ui-color-code-string` and `--ui-color-code-comment`.
