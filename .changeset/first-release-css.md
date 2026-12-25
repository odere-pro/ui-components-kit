---
'@odere-pro/ui-components-kit-css': minor
---

The first release: the styles of each component, with no framework.

- `theme.css` holds the tokens, the reset, the type styles and the fonts Geist and Fragment Mono.
- `components/<name>.css` holds the style of 1 component.
- The print styles use ink on white paper. The action buttons of the agent parts do not show in print.
- Each style is in a cascade layer, so a style of your app with no layer wins. `layers.css` holds the order of the layers.
