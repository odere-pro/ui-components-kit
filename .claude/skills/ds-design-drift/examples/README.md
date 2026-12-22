# Examples

Bottom line: [good-button.css](good-button.css) follows each rule. [bad-button.css](bad-button.css) is an old button of the library with drift. [bad-migrated-card.css](bad-migrated-card.css) is a card from another design system. The tables give each finding that `node scripts/design-check.mjs` must report. The test `scripts/design-check.test.mjs` reads them.

These files are fixtures for the script test. They are not eval cases.

## good-button.css

No finding. What makes it good:

- Each value is a `--ui-*` variable, with the value of the rule as the fallback (DS-3).
- The padding is P − 1 px, so the 1 px border sits inside the 34 px height (L-3, L-4).
- The quiet button is ink at 7%, 11% and 15% for rest, hover and pressed: `--ui-color-fill-quiet`, `-hover` and `-pressed` (K-1, K-2).
- The focus ring is 2 px of the seal, 2 px out, on `:focus-visible` only (L-4).
- The example has no toggle. [The Button spec](../../../../specs/Button.md) gives the look of `pressed`.
- The motion is 150 ms on the hover curve, and it stops with reduced motion (M-3, M-5).

## bad-button.css

| Line | ID | Why it breaks the rule | Fix in good-button.css |
|---|---|---|---|
| 2 | L-1 | 16 px is not a spacing step | `calc(var(--ui-space-4, 13px) - var(--ui-border-width, 1px))` |
| 2 | DS-3 | A raw size in a component style | A `--ui-space-*` variable |
| 3 | L-4 | A 2 px border | `var(--ui-border-width, 1px) solid transparent` |
| 4 | L-5 | A 6 px radius | 8 px, the radius of a control |
| 5 | T-2 | 14 px is not a type size | 16 px, the button role |
| 6 | T-2 | Weight 600 is not a weight of a role | 450, the button role |
| 7 | DS-5 | The outline is removed, so the focus ring is gone | A 2 px ring on `:focus-visible` |
| 8 | M-3 | 300 ms is not a motion time | 150 ms on hover |
| 8 | M-3 | `ease` is not a motion curve | `cubic-bezier(.4, 0, .2, 1)` |
| 8 | M-5 | The motion has no reduced-motion rule | `@media (prefers-reduced-motion: reduce)` |
| 12 | C-1 | `#1f4fbf` is not a colour of the palette | The seal, through `--ui-color-seal` |
| 12 | DS-3 | A raw colour in a component style | `var(--ui-color-seal)` |
| 17 | K-2 | The button shrinks when pressed | A change of the fill |

## bad-migrated-card.css

| Line | ID | Why it breaks the rule |
|---|---|---|
| 3 | L-1 | 4 px is between 2 steps. A card gap is 13 px, from the row "Card, popover" of L-3 |
| 3 | DS-3 | A raw size in a component style |
| 4 | L-1 | 24 px is not a spacing step. A card padding is 21 px |
| 4 | DS-3 | A raw size in a component style |
| 5 | C-1 | `#e5e7eb` is not a colour of the palette. A card has a fill and no border (P-3) |
| 5 | DS-3 | A raw colour in a component style |
| 6 | L-5 | A 12 px radius. A card radius is 13 px |
| 7 | C-1 | A see-through white is not a colour of the palette |
| 7 | DS-3 | A raw colour in a component style |
| 8 | S-3 | Glass: the library has none |
| 9 | T-1 | Inter is not a font of the library |
| 10 | M-3 | 250 ms is not a motion time |
| 10 | M-3 | `ease-out` is not a motion curve |
| 10 | M-5 | The motion has no reduced-motion rule |
| 14 | L-1 | 6 px is not a spacing step. A label to a title is 8 px, 2 steps in |
| 14 | DS-3 | A raw size in a component style |
| 15 | T-2 | 20 px is not a type size. A card title is H3 at 26 px, or H4 at 16 px |
| 16 | T-2 | `bold` is not a weight of a role. Headings are 500 |
| 17 | T-2 | A 28 px line height is not a line height of a role |
| 21 | C-2 | `#0f172a` is not a colour of the dark palette. A card is `#1F1F1F` |
| 21 | DS-3 | A raw colour in a component style |

## Manual findings

Code cannot see these. The checklist finds them.

| Bad | ID | Good |
|---|---|---|
| A page with 2 seal buttons: Save and Publish | P-2, K-1 | One seal button for the main action. The other action is quiet |
| A card with a fill and a border | P-3 | A fill and no border |
| A row with a red wash for an error | P-7, K-5 | The error icon and the word "Error", no wash |
| A spinner with no word while an agent works | A-2 | The word "working", with the light band on the words of the step |
| A checked box in the seal colour | K-4 | A checked box in ink |
| A document page with the 110 px title over the mesh | T-3, S-2 | H1 at 68 px and no mesh |
