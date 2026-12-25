---
'@odere-pro/ui-components-kit-core': minor
'@odere-pro/ui-components-kit-css': minor
'@odere-pro/ui-components-kit-astro': minor
---

New component: SearchDialog, a search window over the page.

- Cmd+K on a Mac and Ctrl+K elsewhere open and close it from any place of the page. A button opens it too and shows the keys. The prop `shortcut` changes the letter or switches it off.
- It holds results in groups. A result is a link, or an action that sends `choose`. Filters and key hints are options. Cmd+Enter or Ctrl+Enter opens a marked link in a new tab.
- The library filters the results by text. For results from a server, the page listens to `searchText` and calls `searchWindow.showResults(root, groups, text)` of core.
- With no script, a link goes to the page in `searchPage`.
