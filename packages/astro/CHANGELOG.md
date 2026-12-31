# @odere-pro/ui-components-kit-astro

## 1.1.0

### Minor Changes

- 64bce04: AppNav items take `count`, a small number at the end of the row. An item with `value` in place of `href` is a button, and it sends the event `chooseItem`. In the type of `items`, `href` is now optional.
- 638b11a: A BarList can end with a total row (`total`). With `compact`, its rows are 34 px high in a container under 440 px.
- 3c9de4f: Breadcrumbs take `inBar` for a place in a bar. They then have no space under them.
- 86eb30a: A Composer has the slot `buttonsContent` for more buttons, such as a microphone or a Menu. An AgentAura around a button in it shows its full light. `maxLength` sets a text limit, and `limitLabel` gives the words that show under the field when the text reaches it.
- 5378b3f: A Dialog can show content with only a close button: set `closeLabel` in place of `confirmLabel` and `cancelLabel`, which are now optional. `open` lets your page open and close it, and `wide` gives it 8 columns. In a Svelte page, use `bind:open`. If you wrote the HTML attribute `open` on a Dialog before, it now opens as a window over the page.
- 04852f8: A Field and a Select take `labelHidden`, as a Checkbox does. The label then shows to a screen reader only. Use it where the place says what the control does, such as a cell of a table.
- 644b4dc: A Field of the type `password` takes `showLabel`, such as "Show password". It adds a button with an eye that shows the text and hides it again. The text hides when the form is sent or reset.
- da5cba8: A FileField sends `chooseFiles` with the files, and `dropLabel` shows a drop area around the control.
- 1104568: A Frame takes the slots `bottom`, `status` and `phoneNav`, and the props `bottomLabel`, `bottomClosed`, `leftRail` and `rightOverlay`. It sends the event `changeSide`. A page opens and closes a side with `sideColumns.setSideOpen` of core.
- c8b5c85: 3 parts for a site with documents. A PartNav shows a reading time for each part with `time`. A ProgressBar has its own text before the first part with `detailStart`, such as "Start" on a landing area. An AppNav puts its links in groups with `group`, such as "Guides" and "Decisions". In the top bar of a phone, each link of a PartNav has the text colour, and the focus ring of a link on 2 lines does not cover its text.
- bedf3bc: A Markdown text can hold live parts of the page. A comment such as `<!-- slot: orders -->` on its own line gives the place, and the page gives the part for that name: a named slot in Astro, `slotContent(name)` in Svelte and React. A name with no part shows nothing.
- bbaf482: An entry of a Menu takes `divider`, which puts a line above it, and `current`, which marks the entry that applies now with a check.
- d15e1b2: An entry of a Menu takes `set`, the name of the set of choices that it belongs to, such as "Order". A screen reader then reads the entry as 1 choice of that set and tells if it is on. Each set has its own `current` entry, and a menu can hold sets and actions.
- 6eeff44: The ModeSwitch shows an icon in place of its text: a sun in the dark mode, and a moon in the light mode. The fill is the same in both modes. The `label` stays required, and a screen reader reads it. The icon set has 2 new icons, `weatherSunny` and `weatherMoon`.
- 45f9085: A ProgressBar takes `indeterminate` for work with no known end, and `stopLabel` for a button that sends `stop`. `value` is now optional, and a bar with a known end still needs it.
- b4bdd9e: A SearchDialog keeps the marked result when more results come for the same text. A result takes `keys` and `macKeys`. The props `cutText` and `total` tell that the results are cut, and `showResults` takes the total as its fourth argument. The event `openSearch` tells that the window opened.
- 83224a9: An item of a StatusBar takes a `title`, the `keys` and the `macKeys` of its shortcut, and the tone `working` for work that goes on.
- fedb987: A Table can hide a second list of columns under 880 px (`middleHidden`), show rows that count less (`mutedRows`), mark 1 row (`markedRow` with `markedLabel`) and put a bar in a cell (`barColumn` with `bars`). `breakWords` breaks long words in some columns, `wrapHead` wraps the column names and `headHidden` hides the header row of a list of facts.
  
  The scroll box of a Table and a DataTable is a Tab stop only while it scrolls. `tableScroll.focusTable(table)` of core moves the focus to it from code.
- 9cb8aaf: A Table can sort, choose a row, load and hide columns. `sortable` turns column names into buttons that send `changeSort`: your page sorts its values and gives `sortColumn` and `sortDirection` back. `chooseRows` sends `chooseRow`, and `currentRow` marks the row that your page shows. `loading` with `loadingLabel` keeps the old rows and says that new ones come. `narrowHidden` hides columns in a container under 440 px. The box of a Table no longer cuts the light of a working AgentAura in a cell.
- b6a9b84: Tabs take `closeLabel`, the title of the close button of each tab.

### Patch Changes

- 83f9617: The pattern of a live docs site puts all parts on 1 page, in the order idea, how it works, architecture, documentation and an optional FAQ. The end of a part links only to its source.
- bda7ed5: Each open tab follows the mode that another tab stores. After the Back button, a page shows the stored mode and the saved side columns. The header row of a Table with `stickyHead` has the colour of a side column and of a ChatBubble, and it stays at the top edge of a Dialog and a Popover.
- Updated dependencies [64bce04]
- Updated dependencies [638b11a]
- Updated dependencies [3c9de4f]
- Updated dependencies [86eb30a]
- Updated dependencies [5378b3f]
- Updated dependencies [04852f8]
- Updated dependencies [644b4dc]
- Updated dependencies [da5cba8]
- Updated dependencies [1104568]
- Updated dependencies [db4405a]
- Updated dependencies [c8b5c85]
- Updated dependencies [bedf3bc]
- Updated dependencies [bbaf482]
- Updated dependencies [d15e1b2]
- Updated dependencies [6eeff44]
- Updated dependencies [45f9085]
- Updated dependencies [b4bdd9e]
- Updated dependencies [83224a9]
- Updated dependencies [bda7ed5]
- Updated dependencies [fedb987]
- Updated dependencies [9cb8aaf]
- Updated dependencies [b6a9b84]
  - @odere-pro/ui-components-kit-css@1.1.0
  - @odere-pro/ui-components-kit-core@1.1.0
  - @odere-pro/ui-components-kit-icons@1.1.0
  - @odere-pro/ui-components-kit-markdown@1.1.0

## 1.0.0

### Major Changes

- fa8c9d5: The ModeSwitch is a toggle with 1 label. It is pressed in the dark mode and has the ink fill. Write `label="Dark mode"` in place of `dark`, `light`, `toDark` and `toLight`. In core, `mode.modeName`, the type `mode.ModeOptions` and the option `frame` of `mode.bindModeSwitch` and `mode.bindModeSwitches` are gone, because the ModeSwitch has no status region.

### Minor Changes

- 9127ff8: The facts say better when to use which component. Each description tells what the user can do with the component and how it differs from its nearest one. Near components now name each other. The index has the new section "Choose by need", with 1 component for each need. The file `cases.json` has needs with the right component and the near wrong ones, to test the choice of an agent.
- f04a9d3: A BarChart shows a number on each bar, and the Legend gives the number of the target. With more than 12 bars, only the marked bar has a number. Take the number out of `texts.target`, because the Legend adds it.
- 52763ad: The new component `BarList` compares named rows with a horizontal bar and a number. A row can lead to a page with `href`. With `limit`, the bar shows how much of the limit of the row is used, and `note` says in words when the value is over it. `marked` gives 1 row the seal, and `markedLabel` tells a screen reader what that row is.
- 1be186b: The new component `Breadcrumbs` shows the path from the top of the app to the current page. Each level above the page is a link, and the last item is the current page. In a container under 440 px, only the link to the level directly above shows.
- b9dbb98: The new component `CardGrid` puts cards of equal width in an even grid. With `arrange`, the user moves a card with 2 buttons or a drag, and removes it. The events `moveCard` and `removeCard` tell the page, and `movedItems` of core gives the new list.
- 223f31e: The button of a CopyButton is in the top right corner of the code block, and it covers no code. `language` shows the name of the language on the edge of the block. `labelHidden` shows only the icon, for a cell of a Table. A `span` with `data-code` gives a word of the code its colour.
- 8aa962e: A DataTable keeps each body cell of 32 characters or less on 1 line, as the Table does. The new prop `stickyHead` keeps the header row at the top of the window while the table is not wider than its container.
- 9299c87: The new component `Disclosure` shows and hides 1 block of detail behind a short label. It is a native `details`, so it works with no script. Give several the same `name`, and 1 block is open at a time. In Svelte, `open` can be bound.
- d307ed4: A Figure can open its drawing in a window of the full screen: give it `openLabel` and `closeLabel`. With `wide`, a drawing keeps a width of 864 px and scrolls in its own box.
- 2cc90d5: A FilterBar leaves the note of a row out of its count and takes the note away with the row. A link or an address that goes to a row which a chip hides turns on the first chip, so the row shows.
- 62f7e06: On a phone, the top bar of a Frame and a DocLayout is glass: the content shows through it, with a blur. It is solid while it has the keyboard focus or an open list, and when the user asks for less transparency. Each text and icon in it has the text colour, and the current link has weight 500. The new prop `rightWideOnly` of the Frame and the DocLayout shows the right slot only with 1266 px or more
- b69b247: The side controls of a Frame have 3 repairs. The edge of a side column shows its focus ring for the keyboard only, not after a press or a drag. The button of a saved collapsed column has the quiet fill at the first paint. A bar that stays at the top of the content no longer covers the button of a collapsed column. No prop and no markup changes
- 745cd2c: The new component `InlineCommand` shows a short command in a sentence, and a press copies it. A check mark shows after a good copy, and the text of `error` shows after a fault. With no script, the page shows the command as code. The behaviour `copy` has the new functions `bindInlineCommand` and `bindInlineCommands`.
- 733c319: The new component `Kbd` shows the keys of a shortcut as small key signs. `label` gives the words for a screen reader, `macKeys` and `macLabel` give the keys on a Mac, and `joinText` stands between keys that the user presses one after the other. The behaviour `keySigns` shows the keys of the computer.
- 014a78b: The Markdown is easier to read:
  
  - `texts.headingLink`, such as "Link to {heading}", puts a Link with the sign `#` after each heading of level 2 and 3. Without it, no heading has the link.
  - Code in a line has the font and the size of its text, in italics, with the colour `color.code.option`. A code block does not change.
  - The `code` element of a block has the class `language-<name>`, so a highlighter of the app can colour it.
  - A short ID or file name of 24 characters or less, such as `R-M10`, stays on 1 line. So does a cell of a table with 32 characters or less.
  - The focus ring of a root is around its title, also when the title is in a `header`.
  
  `parseMarkdown` gives a short ID its own `text` node with `unbroken: true`. The markdown package has the new function `languageClass`.
- dbecfed: The control of an open MultiSelect has the ink fill, and its summary and its chevron have the page colour. So the user sees which panel is open. An invalid MultiSelect keeps its error edge. No prop and no markup changes
- b366463: A Button with `aria-expanded="true"` has the ink fill of a pressed toggle: the buttons of a Menu, a Popover, an AppNav and a Frame show that their part is open.
- 9e30f74: The new component `PageFoot` ends a page with 1 quiet row: the name of the site, the version and the date of its text, and a link to the top. The build stops for a date that does not exist. In print, the row keeps the name and the version. A `Frame` puts 89 px above a `PageFoot` in its main slot.
- 712ecea: The PageTitle has the new prop `tallMesh`, for the landing area of a document site. The mesh is then as high as the window and goes on behind the Cards under the title. The lead has the text colour there. The Frame paints its content above the slot `header`
- 29ce3cb: The new component `Pager` moves the user through the pages of a long list. It shows the range, the near page numbers and, with `sizes`, the number of rows on each page. With `href` the pages are links and need no script. If not, the page gets the events `changePage` and `changeSize`.
- 83dce14: The new component `PartEnd` ends a part of a text with links to the part before, the part after and the source. A `Part` gives a `PartEnd` at its end 55 px above.
- dcff12a: The new component `PartMenu` lists the sections of 1 part at the start of the part, behind a short label. It shows only when a Frame has less than 1266 px, where the Toc has no column. It is a native `details` with links, so it works with no script. Set `rightWideOnly` on the Frame, so a small screen has the outline 1 time
- 1595c36: In a side column of a Frame of 880 px or more, each item of the `PartNav` has 1 line. A longer label ends with "…", and the full text is in the `title` of its link.
- 6d9daf7: The Part has a new prop `showNumber`. With it, the title starts with the `number`, such as "1. Start", as the item of the PartNav does. Give `kicker` an empty string on such a page, so that the number does not show 2 times. Without the prop, nothing changes.
- 40a4879: The document pattern shows a PartMenu and a PartEnd in each part. The filter pattern shows groups of rows, with a command to copy in each row.
- 29979e5: The `SearchDialog` has more keys, and each one is optional. With `filterKeys`, the arrow keys and `/` change the filter from the field. With `markFirst`, the first result is marked at once. With `actionsLabel`, Alt+Enter opens the `actions` of a result, and the window sends `chooseAction`. With `composeLabel`, Tab closes the window and sends `compose` with the text. A result can have a `mark` with a `markLabel`.
- faf42db: The `SearchDialog` opens in 2 more ways. With `slashKey`, `/` opens it outside a field. With `omitButton`, it has no button of its own, and each Button of the page with `data-ui-search-open` and its `id` opens it. The focus then goes back to that Button. A page that sets `slashKey` gives the user a setting that turns it off.
- 51e0731: The Section has 2 new props. `number` puts a number before the title, such as "1.1 Install". `linkLabel` puts a Link with the sign `#` after the title, so a reader can copy the address of the Section. The sign shows with the pointer on the title and with the keyboard focus, and always on a device with no hover. Without the props, nothing changes.
  
  Core has the new function `headingLink`, which gives the props of that Link.
- 87ac3ef: A tile of StatTiles can have a `verdict`: a Badge under the value that says if the value meets its goal. Give it a `label` and a `tone`.
- cb8f31f: The new component `StatusBar` is a quiet row at the bottom of an app. Each item is a text, a link or a Button with the state in words. A Button sends `chooseItem`, and a screen reader hears only the text of `announce`.
- 9a57e9f: A Table keeps each header cell and each cell of 32 characters or less on 1 line, aligns a row on its first line, and gives a row a fill on hover. The new prop `stickyHead` keeps the header row at the top of the window. In the slot `rowsContent`, a row with `data-part="detail-row"` is a note that a press on the row above opens. Write `data-short` on each short cell of the slot: `isShortCell` of the core package tells which ones.
- d87547f: The new component `Tabs` shows 1 of several views in the same place. Give each item a `panel`, or a `href` for sister pages. The user can close an item with `closable`, and the page gets the events `chooseTab` and `closeTab`. The behaviour `tabList` owns the keys, the focus and the panels.
- 6438b69: New component TagField: 1 form field where the user adds several short texts and removes each one with a press. The form sends each entry with the same `name`. `suggestions` gives the field the list of the Autocomplete. The page can refuse a change with `preventDefault()` on `addEntry` and `removeEntry`, and `entryList.setEntries` sets the list later.
- e29f68e: Body text takes the full width of its content in a Part, a Section, a DocLayout and a Markdown. It had a limit of 672 px. To keep that limit, set `--ui-width-text: var(--ui-width-measure)` on the element around your content. A lead, the text of a Dialog and a Toast keep the limit.
  
  The side columns of a Frame and a DocLayout start wider: 277 px on the left and 307 px on the right. They had 248 px and 198 px. A width that the user chose stays.
  
  New tokens: `--ui-width-text`, and 4 colours for the parts of a code block: `--ui-color-code-option`, `--ui-color-code-name`, `--ui-color-code-string` and `--ui-color-code-comment`.
- 387cc12: An item of the `Toc` takes an optional `number`, and its link then starts with it, such as "1.1 Install". In a side column of a Frame of 880 px or more, each item has 1 line. A longer one ends with "…", and the full text is in its `title`.
- ad65c66: An open WorkSummary has the ink fill of a pressed toggle, so the user sees which line belongs to the open log. The line has a padding of 13 px at its 2 sides, open and closed, so its text starts 13 px further in. No prop and no markup changes

### Patch Changes

- 4a75c74: The facts of the Part and the TaskCard say better when to use them. A Part is the heading that a list at the side goes to, and a TaskCard needs a branch and a diff.
- 9a6d16e: A printed page no longer shows the left column of a Frame. On A4 paper, the style of a narrow screen kept it in the print
- b61cafa: The focus ring of a Link or a Button in a cell of a Table shows on each side. The scroll box cut it in the first and the last column, in the header row and in the last row of a compact table.
- Updated dependencies [f04a9d3]
- Updated dependencies [52763ad]
- Updated dependencies [1be186b]
- Updated dependencies [b9dbb98]
- Updated dependencies [223f31e]
- Updated dependencies [8aa962e]
- Updated dependencies [9299c87]
- Updated dependencies [d307ed4]
- Updated dependencies [2cc90d5]
- Updated dependencies [62f7e06]
- Updated dependencies [9a6d16e]
- Updated dependencies [b69b247]
- Updated dependencies [745cd2c]
- Updated dependencies [733c319]
- Updated dependencies [014a78b]
- Updated dependencies [fa8c9d5]
- Updated dependencies [dbecfed]
- Updated dependencies [b366463]
- Updated dependencies [9e30f74]
- Updated dependencies [712ecea]
- Updated dependencies [29ce3cb]
- Updated dependencies [83dce14]
- Updated dependencies [dcff12a]
- Updated dependencies [1595c36]
- Updated dependencies [6d9daf7]
- Updated dependencies [29979e5]
- Updated dependencies [faf42db]
- Updated dependencies [51e0731]
- Updated dependencies [87ac3ef]
- Updated dependencies [cb8f31f]
- Updated dependencies [9a57e9f]
- Updated dependencies [b61cafa]
- Updated dependencies [d87547f]
- Updated dependencies [6438b69]
- Updated dependencies [e29f68e]
- Updated dependencies [387cc12]
- Updated dependencies [ad65c66]
  - @odere-pro/ui-components-kit-core@1.0.0
  - @odere-pro/ui-components-kit-css@1.0.0
  - @odere-pro/ui-components-kit-markdown@1.0.0
  - @odere-pro/ui-components-kit-icons@1.0.0

## 0.6.0

### Minor Changes

- ac2372c: Set the state of a TaskCard and an AgentState with 1 call: `stateChange.setAgentState(places, { state, label, step })`. Send a form with a Button: the new prop `submit`. Show other words on a Button while the app sends, with no change of its size: the new props `sendingLabel` and `sending`, and the call `buttonSending.setSending(button, isSending)`. Show the name of the agent on a TaskCard: the new prop `agent` with `texts.agent`. Filter a list of cards with a FilterBar: the new prop `list` in place of `table`. Search the rows or the cards by name: the new prop `searchField` of the FilterBar takes the id of a Field. The type of `table` is now optional, so code that reads `table` from `FilterBarProps` can get `undefined`
- 09f2883: Add 3 parts for a form. The new ErrorSummary lists each error with a link to its field, and takes the focus after a send. A Checkbox has the new props `indeterminate`, for a box above a group with some options chosen, and `labelHidden`, for a box in a row of a table. A Field, a TextArea, a Slider, a Select, a MultiSelect, an Autocomplete, an OptionGroup and a CheckboxGroup have the new prop `filledLabel`, which shows who filled the value until the user changes it. The icon `subtract` is new
- 05d3f9b: Give the content more space. The side columns of a Frame and a DocLayout have their own width: 248 px on the left and 198 px on the right, and not 3 of 13 parts of the page. With the new prop `sideControls`, the user can resize and collapse each side column, and the browser keeps the choice. The current link of a PartNav has no line at its start, so its text does not move
- 4ee964a: An app can have a top bar at each width. Put the AppNav in the new slot `top` of a Frame or a DocLayout. The new prop `moreLabel` of the AppNav gives a list for the links that do not fit
- e3e4135: A Table and a DataTable can end with a total row. The new prop `total` gives its values, and a filter never hides it

### Patch Changes

- 05d3f9b: A Composer with a text at the start takes the height of that text again when the font of the page loads. Before, the last line could be hidden
- acc06f7: Correct 2 pattern pages of the facts for agents. In the chat, the text of the agent is muted, and an error shows as an ErrorNote. In the task view, the TaskCards are 21 px apart. The facts of the Frame and the DocLayout point to the section "Needs" of the same page
- Updated dependencies [ac2372c]
- Updated dependencies [05d3f9b]
- Updated dependencies [09f2883]
- Updated dependencies [05d3f9b]
- Updated dependencies [4ee964a]
- Updated dependencies [e3e4135]
  - @odere-pro/ui-components-kit-css@0.6.0
  - @odere-pro/ui-components-kit-core@0.6.0
  - @odere-pro/ui-components-kit-icons@0.6.0
  - @odere-pro/ui-components-kit-markdown@0.6.0

## 0.5.0

### Patch Changes

- 7894193: The README lists each component with its use, and links it to its page in the published Storybook. The home page of the package on npm is now the Storybook.
- 38f375c: The examples in `dist/facts` work better after a paste: 2 parts on 1 line have a space between them, and the Button of the Tooltip shows its icon.
- Updated dependencies [2615632]
- Updated dependencies [7767f02]
- Updated dependencies [58304ad]
  - @odere-pro/ui-components-kit-icons@0.5.0
  - @odere-pro/ui-components-kit-core@0.5.0
  - @odere-pro/ui-components-kit-css@0.5.0
  - @odere-pro/ui-components-kit-markdown@0.5.0

## 0.4.0

### Minor Changes

- 7f0912a: New component: AgentAura, a line and a soft light around a control while an agent works on it.
  
  - It goes around a Button, a Field, a Select or a Checkbox, and not around a part that shows data. The Composer draws the same aura with its prop `working`.
  - A script adds or removes `data-working` on the root. `stateLabel` gives the words to a screen reader.
  - Each point of the line has 3:1 or more in each theme and mode. The focus ring stays 3 px outside it.
  - New tokens: `aura.motion`, `aura.width`, `aura.rest`, `aura.seal`, `aura.working` and `aura.blur`.
- e5deb89: The agent parts have the look of the design guide.
  
  - ProgressLog: a row shows the icon of its state, the title, the command and the time, with a line under it. A row with an error or that waits for input also shows the word of its state. A step takes `command` and `duration`. A long title ends with "…" until the row is open.
  - WorkSummary: the whole line is the control, with the run time first. The root is now a `button`, and `label` is optional hidden text.
  - TaskCard: the state and the age come first, then the title, the branch and the size of the diff. It takes `filesChanged` and `texts.filesChanged`.
  - ProvenanceBadge has a 1 px edge, and all its text is muted. AgentState has a padding of 7 px.
- 6679a6a: The AppNav holds the links between the pages of an app.
  
  - AppNav: `label`, `appName`, `menuLabel` and `items`, with the slot `end`. It is a list in the side column of a Frame. On a phone it is a top bar with a button that opens the list.
  - Core: the behaviour `app-nav`, exported as `appNavList`, opens and closes the list. Escape gives the focus back to the button.
  - With no script, the list shows in the flow of the page.
- e5deb89: The BarChart and StatTiles draw the design guide.
  
  - BarChart: `marked` puts the seal and the only visible number on any one bar. `measured`, `target` and `unit` are optional. The Legend shows only with a target.
  - BarChart: the bars share the width of the chart. `charts.barLayout` of core now gives each height in percent of the plot.
  - StatTiles: `detail` and `base` are optional. On a phone, the tiles have less space.
- 26798f0: Each component works on a page with the Astro `ClientRouter`, after a page change and after Back.
- 6679a6a: The ChangePreview and the InlineDiff show the colour next to its code.
  
  - A line that holds a hex value, `rgb()`, `hsl()` or `oklch()` has a small square with that colour before the value. A colour with alpha shows a check pattern.
  - `colourValues.splitColours` of core finds the colour values of a line, for any framework. An issue number, a link or an id is not a colour.
  - Accept and Reject of a part are 5 px apart, as in the design guide.
- 6679a6a: New component: Composer, the field where the user writes to an agent.
  
  - It sends `send`, `stop` and `attach`. The library sends no data itself.
  - The agent aura shows around it while an agent works. `compose.setWorking` of core sets the working text.
- 6679a6a: There are 5 new components, and the ChangePreview shows who planned the change.
  
  - Card: a filled block with a label, a title, a text, free content and a row of buttons.
  - EmptyState: takes the place of a view with no data. Its button sends `start`.
  - ErrorNote: an error at its place, with an optional button that sends `retry`.
  - LineChart: one value over time. A table gives a screen reader each point.
  - AgentLine: the role, the state and the time of an agent in one quiet line.
  - ChangePreview: the optional prop `agentLine` puts an AgentLine above the title. Its state changes to done after the decision of the user.
- 6679a6a: 3 new components show on top of the page: Dialog, Menu and Toast.
  
  - Dialog: a question or a short form that stops the page. It uses the native `dialog`, is 420 px wide or more on a wide page (`width.dialog`), puts the focus on the first field or on an action, and gives it back when it closes. The page opens it with `dialogOpening.openDialog(root)` of core.
  - Menu: a button that opens a list of actions. The arrow keys, Home, End and the first letter move the focus. Escape closes the list.
  - Toast: a message about a change, with 1 action, such as Undo. A screen reader reads it, and it stays until the user closes it. The page shows it with `toastMessages.showToast(root, { message, actionLabel })` of core.
- e5deb89: The InlineDiff and the ChangePreview show a diff as the design guide does.
  
  - A removed line is on the error wash and an added line is on the done wash. Each keeps its sign, and the line through a removed line leaves the sign free.
  - The buttons of a part sit in a line above its lines, with an icon in front of the label.
  - `texts.count` adds the count of the reviewed parts to the InlineDiff. `reviewedBefore` adds the parts that the page no longer shows.
  - `file` of the ChangePreview is optional.
- d7f7a3e: The ProgressBar has a second look and a text under the bar.
  
  - `variant: 'dotted'` draws the bar as a grid of dots. The default look is `plain`.
  - `detail` adds a line of text under the bar, for example "Part 2 of 9".
  - `detailTemplate` keeps that text in step with the part in view while the page scrolls.
  - The new token `color.track` gives the colour of the empty dots.
- 92043fe: A required prop with an empty value stops the build, and the error names its path, such as `rows[0].unit`. A contract declares a permitted empty value with `mayBeEmpty`.
- 75c3cc8: The Astro package holds the facts of its components for a coding agent in `dist/facts`: when to use a component, its props, slots and events, an example, the page patterns and the theme. Each package has the licence MIT.
- c81910a: A FilterBar can filter a Table that has a Button or a Link in each row.
  
  - Write the rows in the slot `rowsContent`, and the filter values of each row in `data-values`, such as `<tr data-values="waiting">`. The specs and the facts now name this attribute.
  - If no row of the table has `data-values`, the FilterBar stays hidden. Before, each chip except the first showed 0 rows.
- 0463f46: The first release: the Astro components of the design library.
  
  - Controls and text: Button, CopyButton, ModeSwitch, Link, Badge, Kicker, Lead and VisuallyHidden.
  - Data: Table, DataTable, FilterBar, Figure, ProgressBar, StatTiles, BarChart, BulletChart and Legend.
  - Page layouts: Frame, DocLayout, Part and Section, with Toc and PartNav.
  - Parts for work with an agent: AgentLabel, AgentState, ProvenanceBadge, ToolCallCard, ProgressLog, WorkSummary, InlineDiff, ChangePreview, ReviewPanel and TaskCard.
  - Each component passes the attributes that are not props, such as `id`, `class`, `data-*` and `aria-*`, to its root.
  - The build stops with a message when the props of a component have a problem.
  - The ids that the components make are the same in each build.
- a92a94b: New components: Field, Checkbox and ChatBubble.
  
  - Field: a visible label with a native `input`, a help text and an invalid state with an icon and a word.
  - Checkbox: a native check box with its label. A checked box is ink.
  - ChatBubble: a message of the user in the chat with an agent.
- 92043fe: New components: Option, OptionGroup, CheckboxGroup and ButtonGroup.
  
  - OptionGroup: a question with a list of radio buttons, for 1 choice. Option is 1 of its radio buttons.
  - CheckboxGroup: a question with a list of check boxes, for more than 1 choice.
  - Both have a visible title, a help text and an invalid state, and they work in a form with no script.
  - ButtonGroup: a named row of Buttons that belong together.
- a92a94b: The base for the parts that show on top of the page.
  
  - Tokens: `shadow.soft` for a menu and a toast, `shadow.dialog` for a dialog, and `color.scrim` for the layer between the page and a dialog.
  - Button: `iconAlone` shows only the icon of the slot, in a square control. The label stays the name for a screen reader.
  - Contracts: the key `iconAlone` of a contract is now `iconLabels`, so the name `iconAlone` is free for the prop.
- 92043fe: New components: List, Quote and Divider.
  
  - List: items with bullets, with numbers or with the box of a task, and a second level. The slot `itemsContent` takes items with a Link, code or strong text.
  - Quote: the words of another text, with a line at their start.
  - Divider: a thin line between 2 topics.
  - The Markdown component draws its lists, quotes and dividers with them. The look is the same as before.
- e5deb89: Draw Markdown files with the components of the library.
  
  - New components: Markdown and Callout.
  - Table: the slot `rowsContent` takes cells with links and code, and `captionHidden` hides the caption from the eye only.
  - Link: the slot `labelContent` takes a label with code or strong text.
  - Strong text has weight 500 in each component, not 700.
  - The Markdown component draws a heading of level 2 as a Section, a `csv` block as a DataTable and a `diff` block with the look of the InlineDiff.
  - Markdown: the prop `level` sets the level of the title, 1 or 2. 2 texts on 1 page do not share an id.
  - Section: the slot `titleContent` takes a title with code or a Link. A link to a Section or a Part moves the focus to it.
  - The scroll spy marks the Section in view of a Markdown text. A heading in a Section or a footnote marks the Section before it.
- c81910a: A script can show an error in a form part with no new page.
  
  - `formMessages.setMessage(control, text)` shows the message, marks the control as invalid and gives the message to a screen reader. A call with no text takes all of it away.
  - It works in the Field, the TextArea, the FileField, the Select, the MultiSelect, the Autocomplete, the OptionGroup and the CheckboxGroup.
  - Set `invalidLabel` on the part. With no `message`, the part now writes an empty, hidden message that the script fills.
- 92043fe: More inputs for a form.
  
  - Field: the types `search`, `number`, `date`, `time` and `datetime-local`, with `min`, `max` and `step`.
  - TextArea: a text of more than 1 line in a native `textarea` that grows with its text.
  - Slider: a value on a scale in a native range input, with the value next to the label.
  - FileField: 1 or more files in a native file input, with the button in the look of a quiet Button.
- e5deb89: The page parts have the look of the design guide.
  
  - Frame and DocLayout: the right column is optional. `rightLabel` is necessary only if the `right` slot has content.
  - Frame: the side columns have no gap to the page, and their ground goes to the bottom of the page. On a phone, the top bar does not cover the target of the skip link.
  - PartNav: the links are muted capitals with no underline, and the number is part of the line.
  - Lead: `onMesh` gives the text colour on the field of light on a phone. On a phone, the text has the size of the body text.
  - Frame: the top bar on a phone shows the full focus ring of each link.
  - Figure: the caption is 13 px under the picture, and a long word in it wraps.
- 6679a6a: The PageTitle is the one title of an app screen, over the ink mesh.
  
  - PageTitle: `title` and an optional `lead`. The mesh has a grain and fades into the page. Print and forced colours have no mesh.
  - Frame: the slot `header` is above the padded content, so the mesh reaches the edges of the main slot.
  - Frame: a top bar that holds a button with `aria-expanded` does not cut a list that opens under it.
  - Tokens: `color.mesh.ink`, `color.mesh.ink-soft`, `color.mesh.seal` and the type role `type.title.*`. The classic theme has its own `color.mesh-spot`.
- 92043fe: 2 new components show next to a control: Popover and Tooltip.
  
  - Popover: a button that opens a small panel with any content, such as a short form. The page behind it stays in use. Escape, a press outside or a second press on the button closes it. The page closes it from its own code with `popoverPanel.closePopover(root)` of core.
  - Tooltip: a short hint for 1 control, on hover and on keyboard focus. The pointer can move onto the hint, and Escape closes it. A screen reader reads the hint after the name of the control.
- 92043fe: New component: SearchDialog, a search window over the page.
  
  - Cmd+K on a Mac and Ctrl+K elsewhere open and close it from any place of the page. A button opens it too and shows the keys. The prop `shortcut` changes the letter or switches it off.
  - It holds results in groups. A result is a link, or an action that sends `choose`. Filters and key hints are options. Cmd+Enter or Ctrl+Enter opens a marked link in a new tab.
  - The library filters the results by text. For results from a server, the page listens to `searchText` and calls `searchWindow.showResults(root, groups, text)` of core.
  - With no script, a link goes to the page in `searchPage`.
- 92043fe: 3 new form controls share the look of the Field: Select, MultiSelect and Autocomplete.
  
  - Select: 1 choice with a native `select`. It takes the place of the prop `options` of the Field, which is gone.
  - MultiSelect: a button with a short summary that opens a panel of native check boxes. The form sends each checked box.
  - Autocomplete: a text with suggestions that filter while the user types. With `optionsOnly`, only a text of the list is valid.
- e5deb89: The Table and the DataTable have a compact row and a hidden caption, and the DataTable has 3 kinds of a column.
  
  - `compact` gives rows of 34 px with 13 px between columns. The first cell of each row has the weight 500.
  - `captionHidden` keeps the caption for a screen reader only. Use it if a title directly above the table says the same.
  - `columns` gives the kind of a DataTable column: `text`, `number` or `code`. A number column aligns to the end side.
  - `agentStates` shows a cell of a DataTable as an AgentState.
  - A Badge with 1 line is 21 px high with its border.

### Patch Changes

- c81910a: A Badge and a ProvenanceBadge wrap only between words, also in a narrow table.
  
  - A word breaks only when it is longer than the container, so the page does not scroll to the side.
  - The label of a Badge is now in a `span` of its own, after the mark.
- 75c3cc8: Each package has its changelog, so an upgrade can read the changes with no network. The theme example of the facts passes the contrast of each pair.
- 92043fe: The navigation shows the current part more clearly.
  
  - PartNav: the link of the current part and its number have the text colour. The other parts stay muted, and the line stays.
  - `scrollspy`: after a jump to a short part or section, it marks the target and not the one after it. The next scroll takes over again.
  - `scrollspy`: a Part inside another Part, such as an example, does not become the current part.
  - `scrollspy`: at the end of the page, it marks the last part and its last section, also when they are short.
- Updated dependencies [7f0912a]
- Updated dependencies [e5deb89]
- Updated dependencies [6679a6a]
- Updated dependencies [c81910a]
- Updated dependencies [75c3cc8]
- Updated dependencies [e5deb89]
- Updated dependencies [6679a6a]
- Updated dependencies [6679a6a]
- Updated dependencies [6679a6a]
- Updated dependencies [92043fe]
- Updated dependencies [6679a6a]
- Updated dependencies [e5deb89]
- Updated dependencies [d7f7a3e]
- Updated dependencies [92043fe]
- Updated dependencies [75c3cc8]
- Updated dependencies [c81910a]
- Updated dependencies [0463f46]
- Updated dependencies [0463f46]
- Updated dependencies [0463f46]
- Updated dependencies [e5deb89]
- Updated dependencies [a92a94b]
- Updated dependencies [92043fe]
- Updated dependencies [a92a94b]
- Updated dependencies [92043fe]
- Updated dependencies [e5deb89]
- Updated dependencies [c81910a]
- Updated dependencies [92043fe]
- Updated dependencies [ade3b8f]
- Updated dependencies [e5deb89]
- Updated dependencies [6679a6a]
- Updated dependencies [92043fe]
- Updated dependencies [bd5f937]
- Updated dependencies [a92a94b]
- Updated dependencies [cd9180a]
- Updated dependencies [92043fe]
- Updated dependencies [92043fe]
- Updated dependencies [187f6a7]
- Updated dependencies [e5deb89]
  - @odere-pro/ui-components-kit-core@0.4.0
  - @odere-pro/ui-components-kit-css@0.4.0
  - @odere-pro/ui-components-kit-icons@0.4.0
  - @odere-pro/ui-components-kit-markdown@0.4.0
