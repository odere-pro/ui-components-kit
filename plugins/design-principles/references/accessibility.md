---
description: "Accessibility principles with a source and a check: focus, targets, sign-in, native HTML, dialogs and reflow."
tags: [reference, design-principles]
timestamp: 2026-12-23T12:00:00Z
---

# Accessibility

Bottom line: meet the Web Content Accessibility Guidelines (WCAG) 2.2 at the middle level (AA). Use native HTML first. For a custom control, follow the Authoring Practices Guide (APG) for Accessible Rich Internet Applications (ARIA).

| ID | Principle | Source | How to check |
|---|---|---|---|
| ACC-01 | Sticky content or overlays must never hide the item with focus completely. New in WCAG 2.2, level AA. | [WCAG 2.4.11 Focus Not Obscured](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html) | Go through the page with Tab at a small window height. Each focused item stays in view under the sticky header and above the sticky footer. `scroll-padding` corrects most faults. |
| ACC-02 | A pointer target is 24 by 24 CSS px or more, or has sufficient space around it. New in WCAG 2.2, level AA. | [WCAG 2.5.8 Target Size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) | Measure the clickable box of each icon button, not the icon. A 16 px icon needs padding. |
| ACC-03 | Each action that uses dragging also works with single clicks or taps. New in WCAG 2.2, level AA. | [WCAG 2.5.7 Dragging Movements](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html) | For each drag, find the other way: "Move up" and "Move down" buttons in a list, or a click on the track of a slider. |
| ACC-04 | Help links that repeat on pages stay in the same order. New in WCAG 2.2, level A. | [WCAG 3.2.6 Consistent Help](https://www.w3.org/WAI/WCAG22/Understanding/consistent-help.html) | Compare the place of the help link on 3 pages. |
| ACC-05 | Sign-in needs no memory test or puzzle. Allow paste and password managers. New in WCAG 2.2, level AA. | [WCAG 3.3.8 Accessible Authentication](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html) | Paste a password and a one-time code. The fields accept both and set `autocomplete`. |
| ACC-06 | Do not ask again for data that the user gave earlier in the same process. New in WCAG 2.2, level A. | [WCAG 3.3.7 Redundant Entry](https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html) | List each field of a flow with more than one step. A repeated field is filled, or has an option such as "Same as the delivery address". |
| ACC-07 | Focus is always visible. | [WCAG 2.4.7 Focus Visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html) | Search the styles for `outline: none` with no other focus style. Then go through the page with Tab. |
| ACC-08 | A status update reaches screen readers without a move of focus. | [WCAG 4.1.3 Status Messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) | A text such as "Saved" or "3 results" sits in an element with `role="status"`, or with `role="alert"` for an urgent error. |
| ACC-09 | Use native HTML first. Follow the APG keyboard and ARIA patterns when you build a widget. | [WAI-ARIA APG](https://www.w3.org/WAI/ARIA/apg/), [APG: Keyboard interface](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/) | A `div` with a click handler is a finding: use `button` or `a`. Tabs, menus and list boxes are one Tab stop, with arrow keys inside. |
| ACC-10 | A modal dialog moves focus in, keeps focus inside, closes on Escape and returns focus to its trigger. | [APG: Dialog (modal)](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) | Open and close the dialog with the keyboard only. For a destructive action, focus starts on the safe button. |
| ACC-11 | Content reflows at 320 CSS px with no horizontal scroll. Data tables are an exception. | [WCAG 1.4.10 Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) | Set the window to 320 px, or zoom to 400 % at 1280 px. Only a data table can scroll, in its own box. |
