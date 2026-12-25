---
'@odere-pro/ui-components-kit-core': minor
'@odere-pro/ui-components-kit-css': minor
'@odere-pro/ui-components-kit-astro': minor
---

2 new components show next to a control: Popover and Tooltip.

- Popover: a button that opens a small panel with any content, such as a short form. The page behind it stays in use. Escape, a press outside or a second press on the button closes it. The page closes it from its own code with `popoverPanel.closePopover(root)` of core.
- Tooltip: a short hint for 1 control, on hover and on keyboard focus. The pointer can move onto the hint, and Escape closes it. A screen reader reads the hint after the name of the control.
