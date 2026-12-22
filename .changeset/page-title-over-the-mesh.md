---
'@odere-pro/astro': minor
'@odere-pro/core': minor
'@odere-pro/css': minor
'@odere-pro/tokens': minor
---

The PageTitle is the one title of an app screen, over the ink mesh.

- PageTitle: `title` and an optional `lead`. The mesh has a grain and fades into the page. Print and forced colours have no mesh.
- Frame: the slot `header` is above the padded content, so the mesh reaches the edges of the main slot.
- Frame: a top bar that holds a button with `aria-expanded` does not cut a list that opens under it.
- Tokens: `color.mesh.ink`, `color.mesh.ink-soft`, `color.mesh.seal` and the type role `type.title.*`. The classic theme has its own `color.mesh-spot`.
