---
'@odere-pro/ui-components-kit-css': minor
'@odere-pro/ui-components-kit-core': minor
'@odere-pro/ui-components-kit-astro': minor
'@odere-pro/ui-components-kit-svelte': minor
'@odere-pro/ui-components-kit-react': minor
---

Set the state of a TaskCard and an AgentState with 1 call: `stateChange.setAgentState(places, { state, label, step })`. Send a form with a Button: the new prop `submit`. Show other words on a Button while the app sends, with no change of its size: the new props `sendingLabel` and `sending`, and the call `buttonSending.setSending(button, isSending)`. Show the name of the agent on a TaskCard: the new prop `agent` with `texts.agent`. Filter a list of cards with a FilterBar: the new prop `list` in place of `table`. Search the rows or the cards by name: the new prop `searchField` of the FilterBar takes the id of a Field. The type of `table` is now optional, so code that reads `table` from `FilterBarProps` can get `undefined`
