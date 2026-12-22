---
'@odere-pro/tokens': minor
'@odere-pro/core': minor
'@odere-pro/css': minor
'@odere-pro/astro': minor
---

New component: Composer, the field where the user writes to an agent.

- It sends `send`, `stop` and `attach`. The library sends no data itself.
- The agent aura shows around it while an agent works. `compose.setWorking` of core sets the working text.
- New tokens: `aura.*`.
