# @odere-pro/ui-components-kit-tokens

## 1.1.0

No changes in this release.

## 1.0.0

### Minor Changes

- e29f68e: Body text takes the full width of its content in a Part, a Section, a DocLayout and a Markdown. It had a limit of 672 px. To keep that limit, set `--ui-width-text: var(--ui-width-measure)` on the element around your content. A lead, the text of a Dialog and a Toast keep the limit.
  
  The side columns of a Frame and a DocLayout start wider: 277 px on the left and 307 px on the right. They had 248 px and 198 px. A width that the user chose stays.
  
  New tokens: `--ui-width-text`, and 4 colours for the parts of a code block: `--ui-color-code-option`, `--ui-color-code-name`, `--ui-color-code-string` and `--ui-color-code-comment`.

## 0.6.0

### Minor Changes

- 05d3f9b: Give the content more space. The side columns of a Frame and a DocLayout have their own width: 248 px on the left and 198 px on the right, and not 3 of 13 parts of the page. With the new prop `sideControls`, the user can resize and collapse each side column, and the browser keeps the choice. The current link of a PartNav has no line at its start, so its text does not move

## 0.5.0

No changes in this release.

## 0.4.0

### Minor Changes

- 7f0912a: New component: AgentAura, a line and a soft light around a control while an agent works on it.
  
  - It goes around a Button, a Field, a Select or a Checkbox, and not around a part that shows data. The Composer draws the same aura with its prop `working`.
  - A script adds or removes `data-working` on the root. `stateLabel` gives the words to a screen reader.
  - Each point of the line has 3:1 or more in each theme and mode. The focus ring stays 3 px outside it.
  - New tokens: `aura.motion`, `aura.width`, `aura.rest`, `aura.seal`, `aura.working` and `aura.blur`.
- e5deb89: The classic theme has 2 values of the design guide: `color.side` is `#FFFFFF` in the light mode, and `color.on-seal` is `#171717` in the dark mode.
- 6679a6a: New component: Composer, the field where the user writes to an agent.
  
  - It sends `send`, `stop` and `attach`. The library sends no data itself.
  - The agent aura shows around it while an agent works. `compose.setWorking` of core sets the working text.
- 6679a6a: 3 new components show on top of the page: Dialog, Menu and Toast.
  
  - Dialog: a question or a short form that stops the page. It uses the native `dialog`, is 420 px wide or more on a wide page (`width.dialog`), puts the focus on the first field or on an action, and gives it back when it closes. The page opens it with `dialogOpening.openDialog(root)` of core.
  - Menu: a button that opens a list of actions. The arrow keys, Home, End and the first letter move the focus. Escape closes the list.
  - Toast: a message about a change, with 1 action, such as Undo. A screen reader reads it, and it stays until the user closes it. The page shows it with `toastMessages.showToast(root, { message, actionLabel })` of core.
- d7f7a3e: The ProgressBar has a second look and a text under the bar.
  
  - `variant: 'dotted'` draws the bar as a grid of dots. The default look is `plain`.
  - `detail` adds a line of text under the bar, for example "Part 2 of 9".
  - `detailTemplate` keeps that text in step with the part in view while the page scrolls.
  - The new token `color.track` gives the colour of the empty dots.
- 75c3cc8: The Astro package holds the facts of its components for a coding agent in `dist/facts`: when to use a component, its props, slots and events, an example, the page patterns and the theme. Each package has the licence MIT.
- 0463f46: The first release: the design tokens as CSS variables with the prefix `--ui-`.
  
  - `tokens.css` holds the default theme and `classic.css` holds the classic theme.
  - Each theme has a light, a dark and a print mode.
  - `tokenName` and `tokenVar` give the name of a variable in code.
- a92a94b: The base for the parts that show on top of the page.
  
  - Tokens: `shadow.soft` for a menu and a toast, `shadow.dialog` for a dialog, and `color.scrim` for the layer between the page and a dialog.
  - Button: `iconAlone` shows only the icon of the slot, in a square control. The label stays the name for a screen reader.
  - Contracts: the key `iconAlone` of a contract is now `iconLabels`, so the name `iconAlone` is free for the prop.
- 6679a6a: The PageTitle is the one title of an app screen, over the ink mesh.
  
  - PageTitle: `title` and an optional `lead`. The mesh has a grain and fades into the page. Print and forced colours have no mesh.
  - Frame: the slot `header` is above the padded content, so the mesh reaches the edges of the main slot.
  - Frame: a top bar that holds a button with `aria-expanded` does not cut a list that opens under it.
  - Tokens: `color.mesh.ink`, `color.mesh.ink-soft`, `color.mesh.seal` and the type role `type.title.*`. The classic theme has its own `color.mesh-spot`.

### Patch Changes

- 75c3cc8: Each package has its changelog, so an upgrade can read the changes with no network. The theme example of the facts passes the contrast of each pair.
