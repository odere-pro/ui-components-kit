---
description: "The spec of ModeSwitch: the quiet button that switches the page between the dark mode and the light mode, and keeps the choice."
tags: [spec, component]
timestamp: 2026-12-21T14:00:00Z
---

# ModeSwitch

Bottom line: ModeSwitch is a quiet button that switches the page between the dark mode and the light mode, and the page keeps the choice of the user.

## Purpose

- The user switches the mode of the page with one click. Light and dark are equal (S-4, P-5).
- On the first visit, the page follows the system setting of the mode. The user can change it (S-4).
- The label names the current mode: the prop `dark` in the dark mode, and the prop `light` in the light mode.
- The screen reader name is the label, a colon and the action text. The action text is `toLight` in the dark mode and `toDark` in the light mode. Example: "Dark: Switch to light mode".
- A click, Enter or Space switches the mode. The native button gives Enter and Space.
- The shortcut switches the mode only while the ModeSwitch has focus (S-4, WCAG 2.1.4). With the focus anywhere else, the key does nothing.
- `aria-keyshortcuts` gives the shortcut in capitals. The component writes it with one function of the core package, so each library writes the same value.
- The component writes the `aria-label` with one function of the core package: the label, the separator `: ` (a colon and one space) and the action text.
- The shortcut does nothing when Alt, Control or Meta is down. Shift does not stop it, because the behaviour compares the keyboard key in lower case.
- The behaviour writes the new mode to a data attribute of the page root. It also writes the mode to the local storage of the browser, under the key `odere-pro-mode` (`mode.MODE_KEY`). The prefix keeps the key apart from the keys of other scripts on the page.
- A stored mode wins over the system setting. With no stored mode, the label follows a change of the system setting at once.
- If the storage refuses the write, the switch still works. Then the next visit does not keep the choice.
- A page can hold more than one ModeSwitch. Each carries the attribute `data-ui-mode`. `mode.bindModeSwitch` binds one root, for a component that binds itself. `mode.bindModeSwitches` binds each root of a page.
- Each ModeSwitch watches the attribute `data-mode` of the page root. So all show the same mode, also when separate calls bind them or the page sets the attribute. Only the ModeSwitch that the user operates says the new mode.
- Each ModeSwitch listens for its own shortcut, on its own button. The behaviour reads the shortcut from the `aria-keyshortcuts` attribute of that button, in lower case.
- Before the first paint, the page sets the stored mode on the page root. Else the page shows the dark mode for a short time.
- The built button shows the `dark` label and its screen reader name, with the `hidden` attribute. The behaviour removes `hidden` and sets the label of the current mode when it binds. Without the script, the button does not show (Q-6).
- After a change of mode, a polite status region says the label of the new mode. The behaviour clears it first, so each change is said. A change of the system setting is not said (Q-7).
- The core package gives one pre-paint snippet, `mode.prePaint`. A page puts it in an inline script in its `head`. Only the behaviour sets the label (Q-8).
- Each ModeSwitch binds once. A second bind does nothing until the cleanup of the first. The cleanup hides the button again.
- The ModeSwitch does not show in print.
- A page puts the ModeSwitch in a slot of the Frame, for example in the navigation column.

## Anatomy

| Part | Definition |
|---|---|
| button | The native `<button type="button">` element. The control that the user operates |
| label | The visible text of the control: the prop `dark` or `light` of the current mode |
| status region | A `span` with `role="status"` around a VisuallyHidden component. It holds the label of the new mode after a change (Q-7) |
| screen reader name | The `aria-label` of the button: the label, a colon and the action text |
| focus ring | The ring on `:focus-visible` |

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `dark` | A string. Required | None | The label in the dark mode |
| `light` | A string. Required | None | The label in the light mode |
| `toDark` | A string. Required | None | The action text for a screen reader in the light mode |
| `toLight` | A string. Required | None | The action text for a screen reader in the dark mode |
| `shortcut` | A string of one character. Optional | `"t"` | The keyboard key that switches the mode while the ModeSwitch has focus (S-4) |

- No prop name breaks the vocabulary, so each name stays as in the import source.
- The core contract names `toDark` and `toLight` in `iconLabels`. They are the text labels of the button when it shows an icon alone (M-1).
- The ModeSwitch has no `variant` prop. Its look is always the quiet button of K-1.
- The ModeSwitch has no `disabled` prop.

## States

| State | When it applies |
|---|---|
| dark mode | The page shows the dark mode. The label is `dark` and the action text is `toLight` |
| light mode | The page shows the light mode. The label is `light` and the action text is `toDark` |
| hover | The pointer is on the button. The fill fades to the quiet hover fill (K-2, M-3) |
| the press (no approved term: see "Proposed terms") | A pointer or a keyboard key holds the button down. The fill is the quiet press fill (K-2). The button does not shrink (K-2) |
| focus-visible | The button has the keyboard focus. The focus ring shows (L-4, K-2) |

- The ModeSwitch is not a Button in the state `pressed`. The label names the mode, so it needs no `aria-pressed`.
- The ModeSwitch has no `current`, `disabled`, `invalid` or `loading` state.

## Tokens

The component style reads only `--ui-*` variables. The token paths come from the table "Token paths" of [the spec index](README.md#token-paths).

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `height.control` | `--ui-height-control` | 34 px, with the border | L-3, K-1 | The height of the button |
| `space.4` | `--ui-space-4` | 13 px | L-1, L-3, K-1 | The padding P on each side of the label. In CSS it is P − 1 px, plus the border (L-4) |
| `border.width` | `--ui-border-width` | 1 px, inside the height, colour `transparent` | L-4, K-1 | The border of the button |
| `radius.control` | `--ui-radius-control` | 8 px, a continuous corner | L-5, K-1 | The corners of the button |
| `font.sans` | `--ui-font-sans` | Geist | T-1 | The font of the label |
| `type.button.*` | `--ui-type-button-size`, `--ui-type-button-line-height`, `--ui-type-button-weight`, `--ui-type-button-letter-spacing` | 16 px, 26 px, 450, 0 | T-2, K-1 | The label: centred, with greyscale smoothing |
| `color.text` | `--ui-color-text` | `#0D0D0D` light, `#F5F5F5` dark | C-1, C-2, C-5 | The colour of the label |
| `color.fill.quiet` | `--ui-color-fill-quiet` | Ink at 7% of its ground: `#E5E4E0` light and `#272727` dark on the page | K-1, C-5, C-6 | The fill of the button |
| `color.fill.quiet-hover` | `--ui-color-fill-quiet-hover` | Ink at 11% of its ground | K-2 | The fill on hover |
| `color.fill.quiet-pressed` | `--ui-color-fill-quiet-pressed` | Ink at 15% of its ground | K-2 | The fill during the press |
| `color.focus` | `--ui-color-focus` | `#BD4D00` light, `#D96629` dark | L-4, K-2 | The colour of the focus ring |
| `focus.width` | `--ui-focus-width` | 2 px | L-4, K-2 | The width of the focus ring |
| `focus.offset` | `--ui-focus-offset` | 2 px | L-4, K-2 | The space between the edge and the focus ring |
| `duration.hover`, `easing.hover` | `--ui-duration-hover`, `--ui-easing-hover` | 150 ms, `cubic-bezier(.4, 0, .2, 1)` | M-3, K-2 | The fade of the fill |

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | A native `<button type="button">` with no ARIA role. The `aria-label` starts with the visible label, so it meets WCAG 2.5.3 Label in Name. `aria-keyshortcuts` names the shortcut. Tab reaches the button, and Enter or Space switches the mode. The label names the mode, so colour is not the only sign. The one-character shortcut works only while the ModeSwitch has focus (S-4), so it meets WCAG 2.1.4 Character Key Shortcuts. A change of mode changes the name of the button with no announcement: see Q-7 |
| DS-2 | C-5 gives these pairs. `color.text` on `color.fill.quiet` on `color.page`: 15.28:1 light, 13.70:1 dark. On `color.surface`: 14.04:1 light, 12.46:1 dark. `color.muted` icon on `color.fill.quiet` on `color.surface`: 4.84:1 light, 4.20:1 dark. `color.focus` on `color.page`: 4.52:1 light, 5.02:1 dark (L-4). C-5 does not give `color.text` on `color.fill.quiet-hover` and `color.fill.quiet-pressed`. The DS-2 test must compute them in each mode |
| DS-3 | The style reads only the `--ui-*` variables of the table "Tokens". The border colour is the keyword `transparent` of K-1, not a colour value |
| DS-4 | The spec uses only approved terms. "Proposed terms" lists 3 missing terms. The import source stores the mode under a word that the vocabulary does not allow for dark or light. Q-5 is answered: the root attribute is `data-mode` (S-4) |
| DS-5 | The focus ring shows on `:focus-visible` only: `color.focus`, 2 px wide, 2 px outside the edge (L-4, K-2). It is an outline, so it does not move the layout |
| DS-6 | The button is 34 px high and 26 px wide or more: 2 × 13 px of padding P plus the label. It meets the target of 24 by 24 px of WCAG 2.5.8. The button is 34 px on each screen (Q-3) |
| DS-7 | The one transition is the fade of the fill, 150 ms (M-3). Reduced motion stops it (M-5). The page colours change with no transition (Q-4) |

## Fixtures

| Fixture | Props | Use |
|---|---|---|
| `default` | `dark` "Dark", `light` "Light", `toDark` "Switch to dark mode", `toLight` "Switch to light mode" | The default shortcut `t` |
| `shortcut` | `dark` "Dark", `light` "Light", `toDark` "Use dark", `toLight` "Use light", `shortcut` "m" | Another shortcut |
| `long` | `dark` "Use the dark mode", `light` "Use the light mode", `toDark` "Switch the full site to the dark mode", `toLight` "Switch the full site to the light mode" | A long label |

- The fixture `shortcut` was `otherKey` in the import source. The vocabulary gives "key" another meaning: an entry of a Legend.
- The labels of the import source start with a glyph character. The fixtures leave it out: the ModeSwitch shows words only (Q-2).
- The tests also set these conditions, which are not props. They are test conditions only, with no story, so they have no story id:
  - The system setting is dark, and no mode is stored.
  - The system setting is light, and no mode is stored.
  - The stored mode differs from the system setting.
  - The storage refuses the write.
  - 2 ModeSwitch on one page.
  - The focus is not on the ModeSwitch when the user types the shortcut. The mode does not change.
  - The page prints.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | The shortcut is one character and works on the whole page. The user cannot turn it off or remap it, so it fails WCAG 2.1.4. What do we do? | Answered A11Y-1, 2026-12-21: rule S-4. The one-letter shortcut works only while the ModeSwitch has focus (WCAG 2.1.4). The prop `shortcut` stays |
| Q-2 | M-2 has no sun icon and no moon icon. The labels of the import source use glyph characters. How does the button show the mode? | A: words only. B: a new icon from the set of M-1, added to M-2 after a verdict of the owner. Option C (the glyph characters of the import source) is dropped, 2026-12-21: a glyph is an icon outside the set of M-1. Answered A, 2026-12-22: words only |
| Q-3 | L-3 gives the large control of 55 px for a touch button. No rule says if the ModeSwitch uses it on a phone (S-5) | A: the control of 34 px on each screen. B: the large control on the mobile screen: 55 px high, padding P 21 px, radius 13 px (L-3, K-1, L-5). Answered A, 2026-12-22: the control of 34 px on each screen |
| Q-4 | No rule gives a transition when the page colours change to the other mode | A: no transition, as the page change of M-3. B: a new row of M-3 for the change of mode, a fade of 150 ms as the hover motion. M-3 gives the hover fade for a fill only, so this needs a verdict of the owner. Reduced motion stops it (M-5). Answered A, 2026-12-22: no transition |
| Q-5 | The import source stores the mode under a storage key and a root attribute with a word that the vocabulary does not allow for dark or light. Which names do we use? | Answered A, 2026-12-22: rule S-4. The root attribute is `data-mode`, and the token build writes its blocks for that name |
| Q-6 | Before the script runs, or without it, the button shows the `dark` label and does nothing. On a light system setting, that label is wrong | A: the button does not show until the script runs. B: the button shows the `dark` label, as in the import source. Answered A, 2026-12-22: the button does not show until the script runs |
| Q-7 | A change of mode changes the name of the button. No rule says if a screen reader hears the new mode (WCAG 4.1.3) | A: a polite status region gives the new mode, with its text from a prop. B: no announcement: the new name is read when the focus returns to the button. Answered A, 2026-12-22: a polite status region says the label of the new mode, the prop `dark` or `light` |
| Q-8 | The pre-paint script and the label update can sit in a different place in each library | A: one pre-paint snippet from the core package, and only the behaviour sets the label. B: each library writes its own pre-paint script. Answered A, 2026-12-22: one pre-paint snippet from the core package, and only the behaviour sets the label |
| Q-9 | The button shows the current mode, and a press gives the other one. An agent that built pages read the label as the action. Which one does the button show? | A: the current mode, as now. B: the action, such as the mode that a press gives. Answered A, 2026-12-24: the button shows the current mode |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| held | state | A control that a pointer or a keyboard key holds down now. K-2 gives its look. It is not `pressed` |
| mode-switch | behaviour | The logic that reads, switches and stores the mode |
| shortcut | concept | A keyboard key that starts the action of a control while that control has the focus |
