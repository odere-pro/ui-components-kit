# Homes of the rules

Bottom line: each kind of rule has one home and one ID range. A change of a rule can also change the check, the contrast table, a component and the guide. This table says which.

| Kind of rule | Home | IDs | Also changes |
|---|---|---|---|
| A principle of the look | `docs/design/principles/README.md` | P-1 to P-7 | Each section that applies it |
| A font, a type size, a weight, a line height | `docs/design/type.md` | T-1 to T-3 | The drift check (T-1, T-2), `licences.md` for a new font |
| A spacing step, the grid, the padding rule, a border, a corner | `docs/design/layout.md` | L-1 to L-5 | The drift check (L-1, L-4, L-5), the specs of the components (K-*) |
| A colour, the seal, a state colour, a contrast pair | `docs/design/colour.md` | C-1 to C-10 | The drift check (C-1, C-2, C-8), the contrast table (C-5), the theme in `packages/` |
| A component look or a button state | `docs/design/components.md` | K-1 to K-13 | The spec in `specs/`, the stories |
| An agent part, an agent state, the agent aura | `docs/design/agent-parts.md` | A-1 to A-6 | The state colours (C-4) |
| An icon, a motion time or curve, the scrollbar | `docs/design/icons-and-motion.md` | M-1 to M-5 | The drift check (M-3, M-5), `licences.md` for a new set |
| A screen, the mesh, the modes, the phone | `docs/design/screens.md` | S-1 to S-5 | The guide part 8 |

## What the drift check reads

`scripts/design-rules.mjs` reads these parts of the homes. Keep their form, or the check stops with an error that names the ID.

| ID | Part that the check reads |
|---|---|
| L-1 | The table with the columns "Token" and "Value (px)" |
| L-3 | The column "Padding P (px)" |
| L-4 | The sentences "Every border is N px" and "The focus ring is a N px outline with an offset of N px", and the column "Edge" |
| L-5 | The column "Radius (px)" |
| T-1 | The column "Font" |
| T-2 | The columns "Size (px)", "Line height (px)" and "Weight" |
| C-1, C-2 | The columns "Role" and "Value" |
| C-4 | The columns "State", "Colour", "Light wash" and "Dark wash" |
| M-3, A-4 | Each time (`150 ms`, `2 s`) and each `cubic-bezier()` |
