# @odere-pro/ui-components-kit-react

## 0.6.0

### Minor Changes

- ac2372c: Set the state of a TaskCard and an AgentState with 1 call: `stateChange.setAgentState(places, { state, label, step })`. Send a form with a Button: the new prop `submit`. Show other words on a Button while the app sends, with no change of its size: the new props `sendingLabel` and `sending`, and the call `buttonSending.setSending(button, isSending)`. Show the name of the agent on a TaskCard: the new prop `agent` with `texts.agent`. Filter a list of cards with a FilterBar: the new prop `list` in place of `table`. Search the rows or the cards by name: the new prop `searchField` of the FilterBar takes the id of a Field. The type of `table` is now optional, so code that reads `table` from `FilterBarProps` can get `undefined`
- 09f2883: Add 3 parts for a form. The new ErrorSummary lists each error with a link to its field, and takes the focus after a send. A Checkbox has the new props `indeterminate`, for a box above a group with some options chosen, and `labelHidden`, for a box in a row of a table. A Field, a TextArea, a Slider, a Select, a MultiSelect, an Autocomplete, an OptionGroup and a CheckboxGroup have the new prop `filledLabel`, which shows who filled the value until the user changes it. The icon `subtract` is new
- e8d3e67: The React library is new. It has each component of the Astro and the Svelte library, with the same look and the same behaviour, and it needs React 19
- 4ee964a: An app can have a top bar at each width. Put the AppNav in the new slot `top` of a Frame or a DocLayout. The new prop `moreLabel` of the AppNav gives a list for the links that do not fit
- e3e4135: A Table and a DataTable can end with a total row. The new prop `total` gives its values, and a filter never hides it

### Patch Changes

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
