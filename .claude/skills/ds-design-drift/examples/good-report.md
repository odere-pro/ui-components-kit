# Good report: Fix mode on bad-button.css

Bottom line: this report follows the template. Each finding has a rule ID, a location and a fix from the rules. The check runs before and after the fix.

## The report

### Drift report: `.ui-button`

Bottom line: 13 findings, 13 fixed, 0 left, 0 questions to the owner. The button used the values of another system: a 2 px border, a 6 px corner and an 8 by 16 px padding.

| Mode | Files | Check |
|---|---|---|
| Fix | `bad-button.css` | `node scripts/design-check.mjs bad-button.css`: exit 1, 13 findings to 0 |

### Findings

| # | Location | Rule ID | Finding | Fix | Result |
|---|---|---|---|---|---|
| 1 | `bad-button.css:2` | L-1 | Padding of 16 px is not a spacing step | 13 px, P of a control (L-3), minus the 1 px border | fixed |
| 2 | `bad-button.css:2` | DS-3 | A raw size in a component style | `calc(var(--ui-space-4, 13px) - var(--ui-border-width, 1px))` | fixed |
| 3 | `bad-button.css:3` | L-4 | A 2 px border | `var(--ui-border-width, 1px) solid transparent` | fixed |
| 4 | `bad-button.css:4` | L-5 | A 6 px corner | 8 px, the corner of a control | fixed |
| 5 | `bad-button.css:5` | T-2 | 14 px is not a type size | 16 px, the role of a button | fixed |
| 6 | `bad-button.css:6` | T-2 | Weight 600 is not a weight of a role | 450, the role of a button | fixed |
| 7 | `bad-button.css:7` | DS-5 | The outline is removed and no ring replaces it | A 2 px ring of the seal, 2 px out, on `:focus-visible` | fixed |
| 8 | `bad-button.css:8` | M-3 | 300 ms is not a motion time | 150 ms, the hover time | fixed |
| 9 | `bad-button.css:8` | M-3 | `ease` is not a motion curve | `cubic-bezier(.4, 0, .2, 1)` | fixed |
| 10 | `bad-button.css:8` | M-5 | The motion has no reduced-motion rule | `@media (prefers-reduced-motion: reduce)` with `transition: none` | fixed |
| 11 | `bad-button.css:12` | C-1 | `#1f4fbf` is not a colour of the palette | The seal, `var(--ui-color-seal)` | fixed |
| 12 | `bad-button.css:12` | DS-3 | A raw colour in a component style | `var(--ui-color-seal)` | fixed |
| 13 | `bad-button.css:17` | K-2 | The button shrinks when pressed | `filter: brightness(0.94)` | fixed |

### Manual checklist

| ID | Question | Answer |
|---|---|---|
| P-2, K-1 | Does the page have one seal button only? | Yes |
| K-2 | Do hover and pressed change the fill only? | Yes, after fix 13 |
| P-3 | Does the part have a fill or a border, not both? | Yes: the border is transparent |

## Why it is good

- The check runs before and after the fix, and the counts are in the table.
- Each fix takes its value from a rule. Fix 1 uses the component kind (L-3), not only the nearest step.
- The report keeps the headings and the columns of [../templates/drift-report.md](../templates/drift-report.md).
