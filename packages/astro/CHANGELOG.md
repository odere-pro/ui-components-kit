# @odere-pro/ui-components-kit-astro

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
