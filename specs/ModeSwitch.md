---
description: "The spec of ModeSwitch: the toggle that turns the dark mode of the page on and off, and keeps the choice."
tags: [spec, component]
timestamp: 2026-12-21T14:00:00Z
---

# ModeSwitch

Bottom line: ModeSwitch is a toggle with one label, such as "Dark mode". It is pressed while the page shows the dark mode, and the page keeps the choice of the user.

## Purpose

- The user switches the mode of the page with one click. Light and dark are equal (S-4, P-5).
- On the first visit, the page follows the system setting of the mode. The user can change it (S-4).
- The label is the prop `label`, such as "Dark mode". It names what the toggle turns on, and it never changes (Q-10).
- The button writes `aria-pressed="true"` in the dark mode and `aria-pressed="false"` in the light mode. While it is pressed, it has the ink fill (K-1, Q-10).
- The screen reader name is the visible label. A screen reader reads "Dark mode, toggle button, pressed" or "not pressed".
- A click, Enter or Space switches the mode. The native button gives Enter and Space.
- The shortcut switches the mode only while the ModeSwitch has focus (S-4, WCAG 2.1.4). With the focus anywhere else, the key does nothing.
- `aria-keyshortcuts` gives the shortcut in capitals. The component writes it with one function of the core package, so each library writes the same value.
- The component writes no `aria-label`, because the visible label is the name (Q-10).
- The shortcut does nothing when Alt, Control or Meta is down. Shift does not stop it, because the behaviour compares the keyboard key in lower case.
- The behaviour writes the new mode to a data attribute of the page root. It also writes the mode to the local storage of the browser, under the key `odere-pro-mode` (`mode.MODE_KEY`). The prefix keeps the key apart from the keys of other scripts on the page.
- Each open page shows the stored mode. When another tab stores a mode, the page takes it at once. When the browser gives a page back from its cache, such as after the Back button, the page reads the stored mode again (S-4).
- A stored mode wins over the system setting. With no stored mode, `aria-pressed` follows a change of the system setting at once.
- If the storage refuses the write, the switch still works. Then the next visit does not keep the choice.
- A page can hold more than one ModeSwitch. Each carries the attribute `data-ui-mode`. `mode.bindModeSwitch` binds one root, for a component that binds itself. `mode.bindModeSwitches` binds each root of a page.
- Each ModeSwitch watches the attribute `data-mode` of the page root. So all have the same `aria-pressed`, also when separate calls bind them or the page sets the attribute.
- Each ModeSwitch listens for its own shortcut, on its own button. The behaviour reads the shortcut from the `aria-keyshortcuts` attribute of that button, in lower case.
- Before the first paint, the page sets the stored mode on the page root. Else the page shows the dark mode for a short time.
- The built button has `aria-pressed="true"` and the `hidden` attribute, because dark is the default mode (S-4). When the behaviour binds, it first sets `aria-pressed` to the current mode, then removes `hidden`. Without the script, the button does not show (Q-6).
- The ModeSwitch has no status region. The focus is on the button when the user operates it, so a screen reader reads the new pressed state (WCAG 4.1.2, Q-10).
- The core package gives one pre-paint snippet, `mode.prePaint`. A page puts it in an inline script in its `head`. Only the behaviour changes `aria-pressed` after the first render (Q-8, Q-10).
- Each ModeSwitch binds once. A second bind does nothing until the cleanup of the first. The cleanup hides the button again.
- The ModeSwitch does not show in print.
- A page puts the ModeSwitch in a slot of the Frame, for example in the navigation column.

## Anatomy

| Part | Definition |
|---|---|
| button | The native `<button type="button">` element. The control that the user operates |
| label | The visible text of the control, from the prop `label`. It is also the screen reader name |
| focus ring | The ring on `:focus-visible` |

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `label` | A string. Required (Q-10) | None | The visible text and the name of the toggle, such as "Dark mode". It names the dark mode, not the light mode |
| `dark` | Removed (Q-10) | None | The label in the dark mode was a prop. The prop `label` replaces it |
| `light` | Removed (Q-10) | None | The label in the light mode was a prop. The prop `label` replaces it |
| `toDark` | Removed (Q-10) | None | The action text of the light mode. `aria-pressed` replaces it |
| `toLight` | Removed (Q-10) | None | The action text of the dark mode. `aria-pressed` replaces it |
| `shortcut` | A string of one character. Optional | `"t"` | The keyboard key that switches the mode while the ModeSwitch has focus (S-4) |

- `shortcut` keeps its import source name. `label` has the name of the Button prop (Q-10).
- The 4 removed props are a breaking change. The core contract refuses an empty `label`. The release note tells the page to write 1 `label` in place of the 4 texts (Q-10).
- The ModeSwitch has no `variant` prop. Its look is the quiet button of K-1 in the light mode, and the ink fill of K-1 in the dark mode.
- The ModeSwitch has no `disabled` prop.

## States

| State | When it applies |
|---|---|
| dark mode | The page shows the dark mode. The ModeSwitch is `pressed`: `aria-pressed="true"` and the ink fill, with the label in `color.page` (K-1, Q-10) |
| light mode | The page shows the light mode. `aria-pressed="false"` and the quiet fill (K-1, Q-10) |
| hover | The pointer is on the button. The fill fades to the quiet hover fill (K-2, M-3). The ink fill does not change (K-1) |
| the press (no approved term: see "Proposed terms") | A pointer or a keyboard key holds the button down. The fill is the quiet press fill (K-2). The ink fill does not change (K-1). The button does not shrink (K-2) |
| focus-visible | The button has the keyboard focus. The focus ring shows (L-4, K-2) |

- The ModeSwitch has the state `pressed` of the [Button](Button.md) in the dark mode (Q-10).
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
| `color.text` | `--ui-color-text` | `#0D0D0D` light, `#F5F5F5` dark | C-1, C-2, C-5 | The colour of the label on the quiet fill, and the ink fill in the dark mode (Q-10) |
| `color.page` | `--ui-color-page` | `#171717` dark | K-1, C-2 | The label on the ink fill (Q-10) |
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
| DS-1 | A native `<button type="button">` with no ARIA role. `aria-pressed` gives the state (WCAG 4.1.2, Q-10). The visible label is the name, so it meets WCAG 2.5.3 Label in Name. `aria-keyshortcuts` names the shortcut. Tab reaches the button, and Enter or Space switches the mode. The ink fill against the quiet fill is a change of lightness, not of hue, so colour is not the only sign. The one-character shortcut works only while the ModeSwitch has focus (S-4), so it meets WCAG 2.1.4 Character Key Shortcuts. |
| DS-2 | C-5 gives these pairs. On the ink fill, `color.page` on `color.text`: 16.44:1 dark. `color.text` on `color.fill.quiet` on `color.page`: 15.28:1 light, 13.70:1 dark. On `color.surface`: 14.04:1 light, 12.46:1 dark. `color.muted` icon on `color.fill.quiet` on `color.surface`: 4.84:1 light, 4.20:1 dark. `color.focus` on `color.page`: 4.52:1 light, 5.02:1 dark (L-4). C-5 does not give `color.text` on `color.fill.quiet-hover` and `color.fill.quiet-pressed`. The DS-2 test must compute them in each mode |
| DS-3 | The style reads only the `--ui-*` variables of the table "Tokens". The border colour is the keyword `transparent` of K-1, not a colour value |
| DS-4 | The spec uses only approved terms. "Proposed terms" lists 3 missing terms. The import source stores the mode under a word that the vocabulary does not allow for dark or light. Q-5 is answered: the root attribute is `data-mode` (S-4) |
| DS-5 | The focus ring shows on `:focus-visible` only: `color.focus`, 2 px wide, 2 px outside the edge (L-4, K-2). It is an outline, so it does not move the layout |
| DS-6 | The button is 34 px high and 26 px wide or more: 2 × 13 px of padding P plus the label. It meets the target of 24 by 24 px of WCAG 2.5.8. The button is 34 px on each screen (Q-3) |
| DS-7 | The one transition is the fade of the fill, 150 ms (M-3). Reduced motion stops it (M-5). The page colours change with no transition (Q-4) |

## Fixtures

| Fixture | Props | Use |
|---|---|---|
| `default` | `label` "Dark mode" | The default shortcut `t` |
| `shortcut` | `label` "Dark mode", `shortcut` "m" | Another shortcut |
| `long` | `label` "Show the full site in the dark mode" | A long label |

- The fixture `shortcut` was `otherKey` in the import source. The vocabulary gives "key" another meaning: an entry of a Legend.
- The labels of the import source start with a glyph character. The fixtures leave it out: the ModeSwitch shows words only (Q-2).
- The tests check each fixture in the 2 modes and in each library. The label is the same in the 2 modes, and only `aria-pressed` and the fill change (Q-10).
- A test checks that the markup has no `aria-label` and no `role="status"` (Q-10).
- The tests also set these conditions, which are not props. They are test conditions only, with no story, so they have no story id:
  - The system setting is dark, and no mode is stored.
  - The system setting is light, and no mode is stored.
  - The stored mode differs from the system setting.
  - The storage refuses the write.
  - 2 ModeSwitch on one page.
  - Another tab stores the other mode.
  - The browser gives the page back from its cache after another page stored the other mode.
  - The focus is not on the ModeSwitch when the user types the shortcut. The mode does not change.
  - The page prints.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | The shortcut is one character and works on the whole page. The user cannot turn it off or remap it, so it fails WCAG 2.1.4. What do we do? | Answered A11Y-1, 2026-12-21: rule S-4. The one-letter shortcut works only while the ModeSwitch has focus (WCAG 2.1.4). The prop `shortcut` stays |
| Q-2 | M-2 has no sun icon and no moon icon. The labels of the import source use glyph characters. How does the button show the mode? | A: words only. B: a new icon from the set of M-1, added to M-2 after a verdict of the owner. Option C (the glyph characters of the import source) is dropped, 2026-12-21: a glyph is an icon outside the set of M-1. Answered A, 2026-12-22: words only. Changed by Q-10, 2026-12-27: the words are now 1 label that does not change |
| Q-3 | L-3 gives the large control of 55 px for a touch button. No rule says if the ModeSwitch uses it on a phone (S-5) | A: the control of 34 px on each screen. B: the large control on the mobile screen: 55 px high, padding P 21 px, radius 13 px (L-3, K-1, L-5). Answered A, 2026-12-22: the control of 34 px on each screen |
| Q-4 | No rule gives a transition when the page colours change to the other mode | A: no transition, as the page change of M-3. B: a new row of M-3 for the change of mode, a fade of 150 ms as the hover motion. M-3 gives the hover fade for a fill only, so this needs a verdict of the owner. Reduced motion stops it (M-5). Answered A, 2026-12-22: no transition |
| Q-5 | The import source stores the mode under a storage key and a root attribute with a word that the vocabulary does not allow for dark or light. Which names do we use? | Answered A, 2026-12-22: rule S-4. The root attribute is `data-mode`, and the token build writes its blocks for that name |
| Q-6 | Before the script runs, or without it, the button shows the `dark` label and does nothing. On a light system setting, that label is wrong | A: the button does not show until the script runs. B: the button shows the `dark` label, as in the import source. Answered A, 2026-12-22: the button does not show until the script runs. Changed by Q-10, 2026-12-27: the button still does not show. The first `aria-pressed` replaces the first label |
| Q-7 | A change of mode changes the name of the button. No rule says if a screen reader hears the new mode (WCAG 4.1.3) | A: a polite status region gives the new mode, with its text from a prop. B: no announcement: the new name is read when the focus returns to the button. Answered A, 2026-12-22: a polite status region says the label of the new mode, the prop `dark` or `light`. Changed by Q-10, 2026-12-27: the ModeSwitch has no status region, because `aria-pressed` gives the new state |
| Q-8 | The pre-paint script and the label update can sit in a different place in each library | A: one pre-paint snippet from the core package, and only the behaviour sets the label. B: each library writes its own pre-paint script. Answered A, 2026-12-22: one pre-paint snippet from the core package, and only the behaviour sets the label. Changed by Q-10, 2026-12-27: the behaviour sets `aria-pressed`, not the label |
| Q-9 | The button shows the current mode, and a press gives the other one. An agent that built pages read the label as the action. Which one does the button show? | A: the current mode, as now. B: the action, such as the mode that a press gives. Answered A, 2026-12-24: the button shows the current mode. Changed by Q-10, 2026-12-27: the label does not name the current mode |
| Q-10 | Each toggle shows its state with `aria-pressed` or `aria-expanded` and the ink fill (K-1). The ModeSwitch showed its state in its label only | A: a pressed toggle with 1 label that does not change. B: keep the label of the current mode, as Q-9. Answered A, 2026-12-27: "Also change ModeSwitch". A changing label and `aria-pressed` together would say the state 2 times, so the 4 texts go away |

## Proposed terms

| Term | Group | Definition |
|---|---|---|
| held | state | A control that a pointer or a keyboard key holds down now. K-2 gives its look. It is not `pressed` |
| mode-switch | behaviour | The logic that reads, switches and stores the mode |
| shortcut | concept | A keyboard key that starts the action of a control while that control has the focus |
