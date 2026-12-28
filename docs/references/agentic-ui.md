---
description: "The research record of the agent UI practices that the owner collected: each practice with its source and the component or pattern of the library that it maps to."
tags: [references, agentic-ui, research]
timestamp: 2026-12-21T11:00:00Z
---

# Agent UI

Bottom line: the owner likes 11 agent UI practices. Each practice maps to one component or one pattern of the library. The components and their rules are in [../design/agent-parts.md](../design/agent-parts.md).

The verdicts are in [taste.md](taste.md). The general principles are in [../design/principles/agentic-ui.md](../design/principles/agentic-ui.md).

## Practices and components

| Practice | Source | Component or pattern |
|---|---|---|
| Show a preview of a change before the agent applies it | [Cursor](https://cursor.com) | `ChangePreview` |
| Always label the agent as an agent | [Linear](https://linear.app/now/our-approach-to-building-the-agent-interaction-sdk) | `AgentLabel` |
| Acknowledge the task at once | [Linear best practices](https://linear.app/developers/agent-best-practices) | `AgentState`, pattern "acknowledge" |
| Use 4 states only: working, waiting for input, error, done | [Linear agent interaction](https://linear.app/developers/agent-interaction) | `AgentState` |
| Tell the state in words, not with a spinner | [Smashing Magazine](https://smashingmagazine.com/2026/05/practical-interface-patterns-ai-transparency/) | `AgentState` |
| Keep the progress log apart from the conversation. Collapse it, and let each step open | The owner | `ProgressLog`, with a `ToolCallCard` for each step |
| Keep the work log short: files read, changes, commands and time | [Conductor](https://www.conductor.build/workflows/run-parallel-claude-codes) | `WorkSummary` |
| Show a diff inline where the change is, with accept and reject | [Zed](https://zed.dev/docs/ai/agent-panel) | `InlineDiff` |
| Never ask for approval twice. A commit of the changes closes the review | [Zed](https://zed.dev/releases/preview?b=56) | Pattern "one review" in `ReviewPanel` |
| Give each task its own workspace, branch, diff and review step | [Conductor](https://www.conductor.build/docs) | `TaskCard` |
| Mark AI text apart from the text of the user | [iA Writer](https://ia.net/writer) | `ProvenanceBadge` and a text style for AI text in `Message` |

## Avoid

| Option | Why |
|---|---|
| The name of the agent next to the age of a `TaskCard` | The owner chose a line above the branch on 2026-12-27 |
| An `AgentLabel` at the head of a `TaskCard` | The owner chose a line above the branch on 2026-12-27 |

## Open questions

| Question | Who decides | Proposed answer |
|---|---|---|
| A short time limit for the acknowledge pattern | The specification stream | Set the state to working in the same frame as the request, with no time limit to tune |
