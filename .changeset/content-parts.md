---
'@odere-pro/ui-components-kit-core': minor
'@odere-pro/ui-components-kit-css': minor
'@odere-pro/ui-components-kit-astro': minor
---

There are 5 new components, and the ChangePreview shows who planned the change.

- Card: a filled block with a label, a title, a text, free content and a row of buttons.
- EmptyState: takes the place of a view with no data. Its button sends `start`.
- ErrorNote: an error at its place, with an optional button that sends `retry`.
- LineChart: one value over time. A table gives a screen reader each point.
- AgentLine: the role, the state and the time of an agent in one quiet line.
- ChangePreview: the optional prop `agentLine` puts an AgentLine above the title. Its state changes to done after the decision of the user.
