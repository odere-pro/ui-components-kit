# Migration

Bottom line: a component from another design system keeps its job and its behaviour, and takes every look value from the rules. Map each value to a step with the tables here, then run the check.

## Steps

1. List the parts, the props and the states of the source component. Keep each of them.
2. Find the kind of component in K-1 to K-10 or A-1 of [rules.md](rules.md). If no rule covers it, stop and ask the owner.
3. Set the height and the padding P from L-3. Set each gap one step in from P.
4. Map each other value with the tables below.
5. Replace each colour with the colour role of C-1 and C-2, by its job, not by its hue.
6. Run `node scripts/design-check.mjs <file>` and fix each finding.
7. Check the manual rules with [checklist.md](checklist.md).

## Space, corners and type (L-1, L-3, L-5, T-2)

The check prints the nearest step for each value. 2 rules come before the nearest step:

1. Padding, gap and radius come from the row of the component kind in L-3, whatever the source had.
2. A font size and a weight come from the type role of the text in T-2, whatever the source had.

| Source value | Use |
|---|---|
| Padding of a button, a field or a select | The row "Control" of L-3: its height, P, gaps and radius |
| Padding of a large control or a list row | The row "Large control" of L-3 |
| Padding of a badge | The row "Small control" of L-3 |
| Padding of a card or a popover | The row "Card, popover" of L-3 |
| Padding of a dialog or a sheet | The row "Dialog, sheet" of L-3 |
| A pill radius (9999 px or 50% on a control) | The radius of the component kind. The library has no pill |
| Weight 600, 700 or bold | The weight of the type role in T-2: a heading, a label or a button |
| Any other value | The nearest step that the check prints |

If 2 steps are at the same distance and the component kind does not decide, ask the owner.

## Motion (M-3)

| Source | Motion |
|---|---|
| 100 ms to 180 ms on hover | 150 ms, `cubic-bezier(.4, 0, .2, 1)` |
| 200 ms to 300 ms when content enters | 200 ms, `cubic-bezier(.165, .84, .44, 1)` |
| 300 ms to 500 ms on a menu | 450 ms, `cubic-bezier(.34, 1.3, .64, 1)` |
| `ease`, `ease-in`, `ease-out` | The curve of the row above |
| A scale on press | Remove it. Change the fill (K-2) |

## Colour roles and token names

The design rules name the roles. `packages/tokens/names.md` names the tokens. Use these names.

| Job of the colour | Role (C-1, C-2) | Token name |
|---|---|---|
| Text and headings | text | `--ui-color-text` |
| Secondary text, labels | muted | `--ui-color-muted` |
| The page | page | `--ui-color-page` |
| A card or a panel | surface | `--ui-color-surface` |
| A side column | side | `--ui-color-side` |
| The main action, one mark | seal | `--ui-color-seal` |
| The focus ring | focus (L-4) | `--ui-color-focus` |
| Text on the seal | on seal | `--ui-color-on-seal` |
| Dividers | line | `--ui-color-line` |
| The control edge, icons | subtle | `--ui-color-subtle` |
| The edge of the selected item | strong (L-4) | `--ui-color-strong` |
| The quiet fill at rest, on hover and when pressed | quiet fill (K-1, K-2) | `--ui-color-fill-quiet`, `--ui-color-fill-quiet-hover`, `--ui-color-fill-quiet-pressed` |

- A brand colour of the source system is not the seal. Use the seal only for the one main action of the page.
- A red, an amber or a green of the source maps to the agent state colours of C-4 only for an agent state. Else it maps to the error colour with its icon and its word, or to ink.
