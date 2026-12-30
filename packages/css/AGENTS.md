# @odere-pro/ui-components-kit-css

Bottom line: the shared CSS of the library: the cascade layer order, the theme, the self-hosted fonts and one style file for each component. It sits above `tokens` and below `core`. Each library imports these files and writes no style of its own.

## Job

Give the layer order, the theme and the component styles. Each style reads only `--ui-*` variables of `@odere-pro/ui-components-kit-tokens/tokens.css` (DS-3).

## Commands

| Command | What it does |
|---|---|
| `pnpm --filter @odere-pro/ui-components-kit-css run build` | Builds `dist` with `tsc` |
| `pnpm --filter @odere-pro/ui-components-kit-css run typecheck` | Checks the types |
| `pnpm --filter @odere-pro/ui-components-kit-css run test` | Runs the tests with Vitest. They need the built `tokens.css` |
| `pnpm --filter @odere-pro/ui-components-kit-css run pack-check` | `publint` and `attw` on the packed form |
| `node scripts/design-check.mjs <files>` | The design rules on the given style files |

[docs/guides/test-a-component.md](../../docs/guides/test-a-component.md) tells which layer a test goes to, and how to prove it.

## Files

| Path | Role |
|---|---|
| `package.json` | Name, exports (`.`, `./layers.css`, `./theme.css`, `./components/*.css`), `files` and `sideEffects` for the CSS |
| `tsconfig.json` | Extends `tsconfig.base.json`. Tests are not in the type check |
| `src/index.ts` | `layerOrder` and `layerStatement`: the one source of the layer order |
| `src/index.test.ts`, `src/styles.test.ts` | Tests of the layer order, the export paths, the fonts and DS-3 |
| `src/print.test.ts` | Tests of print (C-8): each mark keeps its colour, and no part prints a button that sends an action |
| `src/overlays.test.ts` | Tests of the Dialog, the Menu, the Popover, the MultiSelect, the Autocomplete, the SearchDialog, the Tooltip and the Toast: print, the shadows (L-4), the width below 880 px, the page that does not scroll, reduced motion, and the enter movement that they share with the ChatBubble |
| `src/multi-select.test.ts` | Tests of Q-7 of the MultiSelect: the ink fill of the open control (K-1), with no change on hover, the error edge, the padding, the focus ring, forced colours and print |
| `src/tag-field.test.ts` | Tests of the TagField: the field of the Autocomplete (K-4), the wrap of the entries (L-3), 1 fade of the disabled Button (K-2), print (C-8) and the variables of the spec (DS-3) |
| `src/bar-chart.test.ts` | Tests of the BarChart: the weights and colours of the numbers, each number in the column of its bar (Q-14), the least bar height (CF-2) and the gap over a bar. In each step, the number is before its bar, so `:has(~ [data-marked])` finds the number of the marked bar. A bar with the height `0%` has the least height of 3 px, so the space under its lifted number is 3 px smaller |
| `src/bar-list.test.ts` | Tests of the BarList: the height and the colours of a bar (K-9), the bar of 0, the row on a touch screen (K-7), the narrow container and forced colours. A bar with 2 `rect` has a track: the first is the track, and the second is the filled part |
| `src/figure.test.ts` | Tests of the Figure: the size of its window (K-8), the least width of a wide drawing (Q-10), and print (C-8) |
| `src/frame.test.ts` | Tests of the Frame: no gutter (L-2), the top bar (S-1), the side ground over the full height (S-1), the width and the controls of a side slot (S-6), the focus ring of an edge, the look and the layer of a toggle, the reserved space of the scrollbar in the padding (M-4) and the space above a PageFoot (L-3) |
| `src/side-line.test.ts` | Tests of the 1 line of a label in a side column: the cut is on the Link and not on its row, and only from 880 px (K-11) |
| `src/frame-glass.test.ts` | Tests of the glass top bar of a phone (S-3): the 2 bars, the solid bar, the line, the text colour of each part in it (C-5), the PartNav in it, and the right slot with `rightWideOnly` |
| `src/page-title.test.ts` | Tests of the tall mesh of a PageTitle (S-2): its height, the colour of the lead on it (C-6), and the content of the Frame that paints above it |
| `src/part-menu.test.ts` | Tests of the PartMenu: the width of the Frame where it does not show (S-6), print (C-8), the height of a row (L-3), no rule for its trigger, the variables of its spec (DS-3), and the space that the Part gives under it (L-1) |
| `src/part-nav.test.ts` | Tests of K-11: the current link of a PartNav has no line, each other current Link has it, and forced colours add an underline |
| `src/part-end.test.ts` | Tests of the PartEnd: the row and its wrap (L-1), the sides and the direction of the icons (M-1, M-2), the touch screen (S-5), print (C-8), the 55 px that a Part gives it (L-3) and the variables of its spec (DS-3) |
| `src/titles.test.ts` | Tests of the titles of a Part and a Section: the muted number, and the heading link (K-11), which hides only on a device with hover and does not print |
| `src/breadcrumbs.test.ts` | Tests of the Breadcrumbs: the links with no line (K-11), the target on a touch screen (L-3), the full path in print (C-8), the wrap between 2 levels and the variables of the spec (DS-3) |
| `src/disclosure.test.ts` | Tests of the Disclosure: the ink fill of an open trigger, also in print and in forced colours (K-1), no change on hover (K-2), 1 chevron and no native triangle, the target on a touch screen (L-3) and the variables of its spec (DS-3) |
| `src/status-bar.test.ts` | Tests of the StatusBar: the Small role with a line above (T-2, L-4), the wrap with no hidden item (S-3), the fills of a control (K-4), the ink fill of an open Button (K-1), the mark of each tone (K-3), the target on a touch screen (L-3), no print (C-8) and the variables of its spec (DS-3) |
| `src/page-foot.test.ts` | Tests of the PageFoot: the muted row with a line above (T-2, L-4), the wrap of its parts (L-1), no outer margin (L-3), the target on a touch screen (S-5), the Link that does not print (C-8) and the variables of the spec (DS-3) |
| `src/card-grid.test.ts` | Tests of the CardGrid: the even columns with no filled gap (S-3), the ring of a Button that cannot move (K-2), the line at the new place in forced colours (L-4), the target on a touch screen (L-3), print (C-8) and the variables of the spec (DS-3) |
| `src/diff-lines.test.ts` | Tests of A-5: the washes, the box, the muted file name and count, that an empty line of an InlineDiff takes no space, and the swatch of A-6 |
| `src/shared.test.ts` | Tests that each component file works alone with its imports, that the Checkbox and the Option share their row, and that the 2 copies of the working band are the same |
| `src/markdown.test.ts` | Tests of the Markdown: code in a line (T-1), a short ID on 1 line, and the ring around a title in a `header` (L-4) |
| `src/inline-command.test.ts` | Tests of the InlineCommand: the text of the sentence (T-1), the dotted line (K-11), the ring (L-4), the icon that takes no place (M-2), print (C-8), reduced motion (M-5) and the variables of its spec (DS-3) |
| `src/kbd.test.ts` | Tests of the Kbd: the sign with a 1 px line (L-4), a set on 1 line (L-3), the edge in forced colours and in print, the variables of its spec (DS-3) and that a set with `hidden` does not show |
| `src/table.test.ts` | Tests of the rows of a Table: the cells on 1 line (Q-20), the width of a long cell (Q-23), the fill on hover (Q-24), the header row that stays (Q-22), the room for a focus ring (L-4) and the notes with a script, with no script and in print (Q-21) |
| `src/tabs.test.ts` | Tests of the Tabs: the line under the current tab (L-4), the fade of an end that hides a tab, the heights (S-5), the close button (DS-6), print, forced colours, reduced motion and the variables of its spec (DS-3) |
| `src/pager.test.ts` | Tests of the Pager: the edge of the current number (Q-1), the fills (K-4), a disabled control, the heights (S-5), the narrow container, print, reduced motion, forced colours and the variables of its spec (DS-3) |
| `src/test/read.ts` | The helper that reads a style file for the tests. The build leaves it out |
| `styles/layers.css` | The layer statement alone |
| `styles/theme.css` | The theme: the tokens in the layer `tokens`, then the files of `styles/theme/` |
| `styles/theme/fonts.css` | `@font-face` of Geist (variable, 100 to 900) and Fragment Mono (400) (T-1) |
| `styles/theme/base.css` | The reset layer, the page ground, the body type role, greyscale smoothing, the scrollbar (M-4), reduced motion (M-5), the smooth scroll to a part of the page (M-3). A script that scrolls with no `behavior`, such as the router of SvelteKit, must jump, so the rule needs a target and a link with the focus. Safari gives a clicked link no focus, so there the pointer on the link counts. The reset makes `hidden` win with `!important`, so a component class never shows a part that waits for its behaviour (JS-1) |
| `styles/theme/type.css` | The type roles of T-2 on `h1` to `h6`, `small` and code |
| `styles/theme/print.css` | Print: no motion. The print colours come from the print mode of `tokens.css` (C-8) |
| `styles/components/<name>.css` | One style for each component, for example `button.css` |
| `styles/shared/aura.css` | The one look of the agent aura (A-4). It goes around the content of each root with `data-ui-aura`, or around the `data-part="box"` of that content. It names no other part, and a test keeps this true. `data-no-edge`, from the behaviour `aura`, gives 8 px of space. Where the browser has anchor positioning, the aura follows the place of the content and not of the root. It draws the line with `::before` and the light with `::after`, on the empty `data-part="aura"` of the AgentAura or on the box. Both have `contain: layout`, so the aura is paint only and never makes a page wider. The root has no `contain`, because then the user could not scroll to content that is too wide. The box is then a layer of its own, so the label and the help text go 1 level up. With the focus, a larger `::after` moves the inner edge of the light outside the ring, and a negative spread keeps the light the same size. The box of the Composer has a clear border while an agent works, and the line takes its place, so a page of 320 px does not scroll sideways |
| `styles/shared/card.css` | The card of the Card, the ChangePreview, the ReviewPanel and the TaskCard, with its edge in print (K-6, C-8) |
| `styles/shared/choice.css` | The row, the edge, the focus ring and the disabled look of the Checkbox and the Option (K-4). Each component file gives its corners and its mark. The checked Option has a thick border and no extra element, so its ring prints as a border |
| `styles/shared/choice-group.css` | The frame of the OptionGroup and the CheckboxGroup, their disabled legend, and no space between the last row and the first text under it that shows. The line that says who filled the control is one of these texts. Their component files hold only the import |
| `styles/shared/form-control.css` | The control, its states and the chevron of the Field, the TextArea, the FileField, the Select, the MultiSelect and the Autocomplete (K-4). A rule names the control as a child of the box, because each Checkbox in the MultiSelect has a `control` too. The Slider takes only the label, the box, the ring and the disabled look. The focus rule and the disabled rule name the box with `*`, so the aura has more weight |
| `styles/shared/heading-link.css` | The sign # after a title (K-11). It names no component, so each heading of the library can use it. The function `headingLink` of core gives the props of its Link. It hides with `opacity`, so it keeps its place and can take the focus |
| `styles/shared/layer.css` | The card on top of the page of the Menu, the Popover, the MultiSelect and the Autocomplete: the line, the soft shadow, the corners and the motion (K-4, L-4, M-3) |
| `styles/shared/entries.css` | The rows of the Menu and of the list of the Autocomplete, with the ring inside the edge (K-4, L-4). While an option of the Autocomplete is marked, the input has no ring, so 1 ring shows |
| `styles/shared/side-line.css` | The 1 line of a Link of the Toc and the PartNav in a side slot of a Frame of 880 px or more, with "…" at its end (K-11). `overflow: hidden` is on the Link, because on the row it cuts the focus ring |
| `styles/shared/form-text.css` | The label, the help text, the message and the line that says who filled the control (`[data-part='filled']`), of the Field, the TextArea, the FileField, the Slider, the Select, the MultiSelect, the Autocomplete, the OptionGroup and the CheckboxGroup (K-4). It names the label by its `data-part`, because each row of a CheckboxGroup is a `label` too |
| `styles/shared/diff-lines.css` | The box and the lines of a diff in the ChangePreview and the InlineDiff: the 2 washes, the sign column of 2 characters, the muted same line (A-5) and the swatch of a colour value (A-6). Each component file gives the fill of its box |
| `fonts/geist/`, `fonts/fragment-mono/` | The font files and their `OFL.txt`. Rows in `docs/references/licences.md` (RL-3) |
| `turbo.json` | The inputs of the test task, with `docs/design/component-rules.md`, so a change of a rule runs the tests again |
| `TODO.md` | The open items of the package |

## The component pattern

Each batch copies this pattern. Button is the reference: `styles/components/button.css`.

1. Read the spec in `specs/`. Then write `styles/components/<name>.css`. `<name>` is the component name in kebab case.
2. Line 1 is the layer statement of `layerStatement()`. Each rule sits in `@layer components { ... }`.
3. The root class is `.ui-<name>`. A part of the component is a child selector, such as `.ui-button > svg`.
4. A variant is `[data-variant='<value>']`. A boolean prop is a data attribute with no value, such as `[data-seal]`.
5. A state uses its native or ARIA selector: `:disabled`, `:focus-visible`, `[aria-pressed='true']`, `[aria-expanded='true']`, `[aria-current='page']`. Never a state class.
6. Read only the `--ui-*` variables of `tokens.css`, with no fallback. If a rule value has no token, add the token first with the skill `ds-token`. A test and `make token lint` refuse any other variable.
7. A fill of a rule reads its component token, for example the quiet fill `var(--ui-color-fill-quiet)` (K-1).
8. The focus ring is `var(--ui-focus-width)` solid `var(--ui-color-focus)` with `var(--ui-focus-offset)` (L-4).
9. Each transition stops in `@media (prefers-reduced-motion: reduce)` (M-5).
10. Run `node scripts/design-check.mjs` on the file and `pnpm exec stylelint` until both give 0 findings.

## Shared styles

- A rule that 2 or more components need sits in 1 file, with one selector for each component. The component file imports it with a relative `@import`, after the layer statement. So a user who imports only 1 component file gets the full style.
- `styles/shared/` is not an export path. The BarChart, the BulletChart and the LineChart import `visually-hidden.css`, which holds the clip of the hidden text.
- A bundler can write a shared file again for each component that imports it. So put a base rule and its print rule in the same shared file. Then a later copy never wins over the print rule.
- The working band has 2 copies: see `TODO.md`.

## The mesh of the PageTitle

- The mesh has `z-index: -1` in the stacking context of the PageTitle, so it is under the text and over the page.
- A stacking context in the main slot covers the outline of `main`. So with a header, the Frame draws the ring in `main::after`.
- The browser paints the first gradient on top: the ink field is over the seal field. The test `src/mesh.test.ts` of the tokens computes C-5 in that order too.
- A tall mesh is absolute, so it is higher than the PageTitle and takes no space. The content of the Frame is a layer after it (`z-index: 0`), so the mesh covers no text.
- The fields of a tall mesh are lower than in a normal one, behind the lead. So the lead has the text colour there (PageTitle Q-12).

## The list of the AppNav

- The list is absolute in the top bar of the Frame, so the top bar is its containing block and must not clip it.
- The top bar does not scroll while it holds `[aria-expanded]`. So the list has its own height limit, the viewport less the bar, and its own scroll.
- `@media (scripting: none)` puts the list in the flow, in `app-nav.css` and in `frame.css`. A selector on `[hidden]` moves the page when the script starts.

## The bars at the bottom of the Frame

- A container query cannot style the Frame itself, because the Frame is the container. So no rule in `@container ui-frame` sets a property of `.ui-frame`. The rules set the children.
- Each bar covers all rows of the grid and sticks to the end. A margin above it gives the page the height of the screen, and a margin below it puts the bar after the last row. So a short page does not scroll.
- These rules are in `@media screen and (height >= 480px)`. A low screen and a print keep the bars in the flow, or hide them.

## The glass top bar

- The bar is solid in each state that `:not()` of its selector names, so a state needs no second rule. A browser with no `backdrop-filter` never reads the glass, because it is in `@supports`.
- The glass is not in `@media not (prefers-reduced-transparency)`: a browser that does not know the feature would then never show it.
- A quiet Button in the bar has the side ground under its fill. On the glass alone, its text has 3.99:1 on white in dark mode.
- The line under the bar is in its 55 px. So the open list of the AppNav starts 1 px under the padding box.
- A new component with muted text that a page can put in the bar needs a rule for it in `frame.css`, as the ProgressBar has.

## Print

- A mark that `background` draws needs `print-color-adjust: exact` on its element. Without it, the browser leaves the mark out, because it prints no backgrounds by default. An SVG `fill` needs nothing.
- The quiet fill and the washes do not set it. A sign or a word carries their meaning (C-8).
- A part hides each button that sends an action, in `@media print` and in `[data-mode='print']`. The file buttons of the ReviewPanel print, because they hold the file names and the counts. The chips of the FilterBar print, because they show the filter that is on.

## Parts on top of the page

- The Dialog, the list of the Menu, the panel of the Popover and the MultiSelect, the list of the Autocomplete and the hint of the Tooltip are in the top layer of the browser, so they need no `z-index`. The Toast is fixed with `z-index: 2`, over the top bar of the Frame.
- While a side column of the Frame is collapsed, its toggle is over the main slot. So `main` then has `isolation: isolate`, and no `z-index` in it covers the toggle. While the column shows, `main` has none, so a Toast in it stays over the edge.
- `display: grid` of the panel of the Popover and the MultiSelect is only on `:popover-open`. On the panel itself, it would show a closed panel. The print rule of the MultiSelect has `:popover-open` too, or it loses to that rule.
- A style for text from right to left uses `:is([dir='rtl'], [dir='rtl'] *)`, not `:dir(rtl)`. The build of Vite changes `:dir(rtl)` into a list of `:lang()`, so a page with `dir="rtl"` and no such `lang` loses the style.
- The Slider draws the 2 parts of its track with the `border-image` of the thumb, so the filled part follows the thumb with no script and no `style` attribute. The mask on the track cuts the line at the ends of the track, and not the focus ring. Firefox has its own parts for this. In forced colours, the browser draws the native control.
- The TextArea grows with `field-sizing`. That property ignores `rows`, so `attr(rows type(<number>))` gives the smallest height. A browser that cannot do both keeps the native height and the native handle.
- A `date`, a `time` and a `datetime-local` are a grid, or the text is not in the middle in WebKit. With `display: flex`, Chromium moves the picker icon next to the text. WebKit dims a disabled one a second time, and `-webkit-text-fill-color` stops this, so each disabled field has 1 dim of 40%. They have the focus ring on `:focus`, because WebKit does not match `:focus-visible` on them. `shared/aura.css` names them for the same reason, so that their ring stays away from the light in Safari.
- With no script (`scripting: none`), the MultiSelect hides its button and shows its check boxes in the page. `:not([data-side])` is a panel that no behaviour has placed.
- A bundler can put a shared file after a component file, so a component file wins only with more specificity, never with the order. Examples are `:not([data-side])`, the hidden button of the MultiSelect, and its height: `button[data-part='control']` wins over the fixed height of `form-control.css`.
- The hint of the Tooltip has a clear `::before` over the gap to its control. So the pointer can move onto the hint with no timer (WCAG 1.4.13). `data-side` turns it to the side of the control.
- The window of the SearchDialog has the class `ui-dialog`, so `search-dialog.css` gives only the difference. A page that writes its own component imports `dialog.css` first. `.ui-search-dialog > .ui-dialog:modal` has a higher weight than the media rules of `dialog.css`. The window of a Figure works the same way in `figure.css`.
- The width of the Dialog is only on `:modal`. A page that shows an `open` Dialog in its flow, such as the design guide, gives it a width.
- The page behind a Dialog does not scroll: `:root:has(.ui-dialog:modal)`. The rule is in `@media screen`, so a print of the page is not cut.
- The opacity of a disabled entry is on its icon and its label, so its focus ring keeps the full colour.

## Table

- A short cell has `white-space: nowrap`, and a layer in it takes that from the cell. So `shared/layer.css` and `tooltip.css` set `white-space: normal`.
- A row with a long cell aligns on the first line (`baseline`). A row with short cells only is in the middle.
- The header row stays only with `data-fits`, because `overflow` on the box makes the box the scroll area. In a Frame, `frame.css` puts it under the top bar, but not in a Dialog or a Popover, because they scroll their own content. A browser keeps a sticky row under the padding of its scroll area. So `table.css` moves it up by the padding in these 2, to the top edge, and `frame.css` does it in a side slot with no `sideControls`.
- While a control in a cell has the focus, the box has 8 px of padding and is larger by the same 8 px, so it does not cut the ring. A Link in a header cell needs 7 px at the top, because its box is higher than its line. The rule moves the box up with `inset-block-start` and takes 16 px back with `margin-block-end`. It does not set `margin-block-start`, because a Markdown text gives a table that margin after a line.
- A note is `100cqi` wide with a negative margin of the same size, so its text does not make the columns wider. The box is a size container only while the table has notes.
- `scripting: enabled` hides a closed note, so a page with no script shows each note.

## Rules

- No runtime dependency outside the workspace. Layer order: tokens, css, core, then the libraries.
- A style never defines a `--ui-*` variable. The tokens package gives each one.
- No agent publishes this package (RL-4).
- No comments or docstrings in code.
