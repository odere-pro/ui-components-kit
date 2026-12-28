---
description: "Accessibility principles for the design library: WCAG 2.2 level AA, the criteria new in 2.2, and the WAI-ARIA Authoring Practices."
tags: [principles, accessibility, wcag]
timestamp: 2026-12-20T21:50:00Z
---

# Accessibility

Bottom line: each component meets the Web Content Accessibility Guidelines (WCAG) 2.2, level AA. Use native HTML first. Follow the ARIA Authoring Practices Guide (APG) of the W3C when you build a custom control. The accessibility check of each component is never cut.

| Principle | Source | Example in a component |
|---|---|---|
| Sticky content or overlays must never hide the item with focus completely. New in 2.2, level AA. | [WCAG 2.4.11 Focus Not Obscured](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html) | The sticky `Header` and the `Composer` set `scroll-padding`, so that a focused item scrolls into view. |
| A pointer target is 24 by 24 CSS px or more, or has sufficient space around it. New in 2.2, level AA. | [WCAG 2.5.8 Target Size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) | `IconButton` has a hit area of 24 px or more, also with a 16 px icon. |
| Each action that uses dragging also works with single clicks or taps. New in 2.2, level AA. | [WCAG 2.5.7 Dragging Movements](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html) | `SortableList` has "Move up" and "Move down" buttons. `Slider` also takes a click on the track and the arrow keys. |
| Help links that repeat on pages stay in the same order. New in 2.2, level A. | [WCAG 3.2.6 Consistent Help](https://www.w3.org/WAI/WCAG22/Understanding/consistent-help.html) | `AppShell` has a fixed place for help in the footer or the user menu. |
| Sign-in needs no memory test or puzzle. Allow paste and password managers. New in 2.2, level AA. | [WCAG 3.3.8 Accessible Authentication](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html) | `PasswordField` allows paste and sets `autocomplete`. `OtpField` accepts a pasted code. |
| Do not ask again for data that the user gave earlier in the same process. New in 2.2, level A. | [WCAG 3.3.7 Redundant Entry](https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html) | `AddressForm` has the option "Same as the delivery address". |
| Focus is always visible. | [WCAG 2.4.7 Focus Visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html) | One `:focus-visible` ring token on each interactive part. |
| A status update reaches screen readers without a move of focus. | [WCAG 4.1.3 Status Messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) | `Toast` and the "Saved" text use `role="status"`. |
| Use native HTML first. Follow the APG keyboard and ARIA patterns when you build a widget. | [WAI-ARIA APG](https://www.w3.org/WAI/ARIA/apg/), [APG: Keyboard interface](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/) | `Tabs`, `Menu` and `Listbox` use a roving tab index: one Tab stop, and the arrow keys inside. |
| A modal dialog moves focus in, keeps focus inside, closes on Escape and returns focus to its trigger. | [APG: Dialog (modal)](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) | `Dialog`. On a destructive confirmation, focus starts on the safe button. |
| Content reflows at 320 CSS px with no horizontal scroll. Data tables are an exception. | [WCAG 1.4.10 Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) | The `Frame` becomes one column. Only a `Table` and the drawing of a `Figure` with `wide` can scroll in their own box. A diagram needs 2 dimensions, so the criterion permits it. |
