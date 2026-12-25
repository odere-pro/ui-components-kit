---
'@odere-pro/ui-components-kit-astro': minor
'@odere-pro/ui-components-kit-core': minor
'@odere-pro/ui-components-kit-css': minor
---

The AppNav holds the links between the pages of an app.

- AppNav: `label`, `appName`, `menuLabel` and `items`, with the slot `end`. It is a list in the side column of a Frame. On a phone it is a top bar with a button that opens the list.
- Core: the behaviour `app-nav`, exported as `appNavList`, opens and closes the list. Escape gives the focus back to the button.
- With no script, the list shows in the flow of the page.
