# @odere-pro/ui-components-kit-svelte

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
- 34f1674: In Svelte, a Checkbox sends `on` again when the app takes its `value` away, and an OptionGroup shows the choice of the app after a new name
- bf6d6ce: A part keeps its state when the app changes its props: an open MultiSelect, the error of an Autocomplete, the hint of a Tooltip, the file that the user chose in a ReviewPanel, the last value of a Slider and the focus. A CopyButton and an AgentAura follow content that comes later, and the example of the WorkSummary shows its log
- ae3660a: In Svelte, the user can untick a box of a CheckboxGroup or a MultiSelect that the app ticked after the first render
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

### Minor Changes

- b800966: The form controls take `bind:value` (Field, TextArea, Select, Autocomplete, OptionGroup, Slider), `bind:values` (CheckboxGroup, MultiSelect) and `bind:checked` (Checkbox, Option). A control with no `bind:` works as before.

### Patch Changes

- 7894193: The README lists each component with its use, and links it to its page in the published Storybook. The home page of the package on npm is now the Storybook.
- Updated dependencies [2615632]
- Updated dependencies [7767f02]
- Updated dependencies [58304ad]
  - @odere-pro/ui-components-kit-icons@0.5.0
  - @odere-pro/ui-components-kit-core@0.5.0
  - @odere-pro/ui-components-kit-css@0.5.0
  - @odere-pro/ui-components-kit-markdown@0.5.0

## 0.4.0

### Minor Changes

- 21ea86a: The first release: the Svelte 5 components of the design library, for Svelte 5.57 or newer and for SvelteKit.
  
  - It has the same components, props, events and HTML as `@odere-pro/ui-components-kit-astro`. A slot is a snippet with the same name, and the default slot is `children`.
  - Import each component from its own path, such as `@odere-pro/ui-components-kit-svelte/Button.svelte`. Each component imports its own style.
  - A component draws on the server and in the browser with the same ids, and it follows a prop that changes.
  - A component throws an error with a message when its props have a problem.

### Patch Changes

- 1d82f29: ChangePreview, ReviewPanel and InlineDiff ask again when your app gives them a new change after a decision of the user. An equal change keeps the decision. The text of the MultiSelect always equals the boxes that the form sends.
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
