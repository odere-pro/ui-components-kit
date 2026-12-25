---
'@odere-pro/ui-components-kit-css': patch
---

In a SvelteKit app, a new page starts at its top at once, and Back and forward go to the old place at once. A link to a part of the same page still scrolls smoothly. A scroll that a script starts now jumps, as in a page with no theme. For a smooth one, give `behavior: 'smooth'`.
