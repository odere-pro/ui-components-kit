---
'@odere-pro/ui-components-kit-tokens': minor
'@odere-pro/ui-components-kit-core': minor
'@odere-pro/ui-components-kit-css': minor
'@odere-pro/ui-components-kit-astro': minor
---

New component: AgentAura, a line and a soft light around a control while an agent works on it.

- It goes around a Button, a Field, a Select or a Checkbox, and not around a part that shows data. The Composer draws the same aura with its prop `working`.
- A script adds or removes `data-working` on the root. `stateLabel` gives the words to a screen reader.
- Each point of the line has 3:1 or more in each theme and mode. The focus ring stays 3 px outside it.
- New tokens: `aura.motion`, `aura.width`, `aura.rest`, `aura.seal`, `aura.working` and `aura.blur`.
