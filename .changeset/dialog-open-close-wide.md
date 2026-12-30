---
'@odere-pro/ui-components-kit-css': minor
'@odere-pro/ui-components-kit-core': minor
'@odere-pro/ui-components-kit-astro': minor
'@odere-pro/ui-components-kit-svelte': minor
'@odere-pro/ui-components-kit-react': minor
---

A Dialog can show content with only a close button: set `closeLabel` in place of `confirmLabel` and `cancelLabel`, which are now optional. `open` lets your page open and close it, and `wide` gives it 8 columns. In a Svelte page, use `bind:open`. If you wrote the HTML attribute `open` on a Dialog before, it now opens as a window over the page.
