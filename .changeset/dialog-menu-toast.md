---
'@odere-pro/ui-components-kit-tokens': minor
'@odere-pro/ui-components-kit-core': minor
'@odere-pro/ui-components-kit-css': minor
'@odere-pro/ui-components-kit-astro': minor
---

3 new components show on top of the page: Dialog, Menu and Toast.

- Dialog: a question or a short form that stops the page. It uses the native `dialog`, is 420 px wide or more on a wide page (`width.dialog`), puts the focus on the first field or on an action, and gives it back when it closes. The page opens it with `dialogOpening.openDialog(root)` of core.
- Menu: a button that opens a list of actions. The arrow keys, Home, End and the first letter move the focus. Escape closes the list.
- Toast: a message about a change, with 1 action, such as Undo. A screen reader reads it, and it stays until the user closes it. The page shows it with `toastMessages.showToast(root, { message, actionLabel })` of core.
