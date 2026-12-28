---
description: 'The index of the component specs, the token paths that the specs cite, and the questions to the owner that more than one spec shares.'
tags: [spec, readme]
timestamp: 2026-12-21T14:00:00Z
---

# Specs

Bottom line: this folder holds one spec for each component, layout and agent part. The Astro, Svelte and React libraries build from these specs. A spec takes each value from a rule of [docs/design/](../docs/design/README.md) and cites its ID. A value that no rule gives is a question to the owner.

## How a spec is made

- The file is `specs/<Name>.md`. `<Name>` is the PascalCase term of [the vocabulary](../docs/standard/vocabulary.md).
- The spec has each section of [the template](_template.md), in its order. It can end with the section "Proposed terms".
- The props come from the import source, with the names of the vocabulary. When the contracts of the core package merge, the contract wins and the spec changes to match it.
- The token paths come from the table [Token paths](#token-paths). When the token package merges, its semantic names win and the specs change to match them.
- The behaviour of a component, its keyboard use and its screen reader text are bullets in the section "Purpose" and in the row DS-1.
- A fixture keeps the name that it has in the import source, for example `default` and `long`. Then a story has the same id in each library. The example text of a fixture is neutral.
- Exception: if the name in the import source holds a "Do not use" word of the vocabulary, the fixture gets a new name. The table [Renamed fixtures](#renamed-fixtures) gives each old name and new name.
- The core behaviours bind on data attributes. The section [Events](#events) tells how a component tells the page of an action.
- The root takes each attribute that is not a prop. See [Attributes of the root](#attributes-of-the-root).
- An id that a component makes is the same in each build. See [Ids](#ids).
- One core behaviour owns the client state of a component, for example the label, the icon and the live text of a CopyButton. Each library renders only the first markup. For the mode, core gives one script that runs before the first paint.
- A part that works only with a core behaviour has the `hidden` attribute. The behaviour removes it when it binds. So a page never shows a control that does nothing. Exception: the [WorkSummary](WorkSummary.md) and the Buttons of a [StatusBar](StatusBar.md) are controls and show with no script, because the page owns `open` or `expanded` and must handle the event.
- A component holds no fixed text of its own. Each visible or spoken text comes from a prop or a slot.
- The slot of a spec is the default slot in Astro, the `children` snippet in Svelte and the `children` prop in React. A spec uses no render prop. A spec that needs a named slot gives its form in each library, as the Button, the Frame, the DocLayout and the ReviewPanel do. Exception: the content of a CardGrid is a snippet or a function that gets the item.

## When to use it

An agent that builds an app chooses a component from its advice, not from its spec. So the spec of a new component has the section "When to use it", between "Purpose" and "Anatomy". The build copies its texts, with the same words, to `packages/core/advice/<Name>.md`:

| In the spec | In the advice | Who reads it |
|---|---|---|
| **Purpose** | The `description` in the front matter | The index of the facts shows only this line. So it alone tells the component from each similar one |
| **Intent** | The first item of "Use it when" | The agent compares it with what the user of the app wants to do |
| "Use it when" and "Use something else when" | The sections with the same names | The agent checks its choice, and goes to a better component |
| "Lines for the other components", if the spec has it | The advice of each component in the table, under the heading in the table | An agent that starts at a similar component finds the new one |

- Write the texts as advice: name a component with no link. Give no ID of a rule and no question.
- The lists name only components that the library has. A line between 2 new components is in the table of 1 of the 2 specs.
- If a component in the table is not in the library yet, leave its line out. Its own build finds the line with `grep '^| <Name> |' specs/*.md`.
- If you change a text in the spec or in the advice, change the other one in the same change.

## Attributes of the root

Each component passes each attribute that is not a prop to its root element, for example `id`, `class`, `data-*` and `aria-*`. `rootAttributes(own, page)` of the core package gives the result, so each library has the same order of precedence:

1. A name that is a prop is a prop. It never goes to the root as another attribute. For example, the `id` of a Table goes to its `table` element.
2. `class` joins: first the class of the component, then the class of the page. In React, the name is `className`.
3. If the component sets an attribute, the value of the component wins. So the page cannot remove a `data-ui-*` binding or the `type` of a Button. A value of `false` is also a set value.
4. If the component gives no value, the value of the page goes to the root. For example, a Link that is not external takes `rel` from the page.

- A component that renders another component as its root passes the attributes to it. The root of a [DocLayout](DocLayout.md) is the root of its Frame.
- A component with no root element, such as StatTiles with no tile, writes no attribute.

## Optional props

An optional prop with an empty value is the same as no prop. No value, `null`, `NaN`, a text with no character, an empty list and an empty object are empty. `givenProps` of the core package drops them, so each library renders the same markup, with no empty element and no empty attribute.

- An optional prop that is given alone draws the part. A value that needs a word, such as `measured` of a [BarChart](BarChart.md), does not show without its word.
- An empty value can have a meaning. Then the contract says so with `optionalText`. An empty `alt` of a [Figure](Figure.md) marks a decorative picture.

## Required props

A required prop with no value or an empty value stops the build. A text with no character, an empty list and an empty state are empty. `problemsOf` of the core package names each one with its path, for example `rows[0].unit`, so a new contract needs no check of its own.

- An empty required value can have a meaning. Then the contract says so with `mayBeEmpty`, and the part draws with it. An empty `kicker` of a [Part](Part.md) shows no Kicker, and an empty list of tiles shows no [StatTiles](StatTiles.md).
- A text that names something for a user has no such meaning, so it is never empty.

## Events

The DOM `CustomEvent` that a core behaviour sends is the one source of events. It bubbles, and the page listens to it in each library.

- A component has no event props. Exception: the CardGrid, the ChangePreview, the InlineDiff, the ReviewPanel, the TagField, the TaskCard and the WorkSummary have callback props in Svelte and React.
- Svelte: the callback prop is `on<event>`, for example `onshowFile`. React: it is `on<Event>`, for example `onShowFile`. Astro has no callback prop.
- The library listens to the `CustomEvent` on the root and calls the callback prop with it. It sends no second event. So the page reads `detail`, and calls `preventDefault()` on an event that can be cancelled.
- The name of an event is in camelCase, for example `acceptAll`.

## Ids

A component that points at one of its parts, for example with `aria-labelledby`, makes the id of that part. `partId` of the core package gives it.

- Astro calls `partId` with no key: a counter makes the id. So 2 builds of the same source give the same HTML.
- Svelte gives the key of `$props.id()`, and React gives the key of `useId()`. So the server and the browser write the same id.
- Do not use a random id. Do not use a counter in Svelte or React.
- Do not put a text of the page in an id. The parts of a list take their index, because a text such as `@@ -1,4 +1,6 @@` holds white space and breaks an ARIA reference.

## Index

| Spec                                  | Kind      | Batch |
| ------------------------------------- | --------- | ----- |
| [Badge](Badge.md)                     | component | 1     |
| [Button](Button.md)                   | component | 1     |
| [CopyButton](CopyButton.md)           | component | 1     |
| [Kicker](Kicker.md)                   | component | 1     |
| [Lead](Lead.md)                       | component | 1     |
| [Link](Link.md)                       | component | 1     |
| [ModeSwitch](ModeSwitch.md)           | component | 1     |
| [VisuallyHidden](VisuallyHidden.md)   | component | 1     |
| [Table](Table.md)                     | component | 2a    |
| [DataTable](DataTable.md)             | component | 2a    |
| [ProgressBar](ProgressBar.md)         | component | 2a    |
| [Figure](Figure.md)                   | component | 2a    |
| [StatTiles](StatTiles.md)             | component | 2b    |
| [BarChart](BarChart.md)               | component | 2b    |
| [BarList](BarList.md)                 | component | 5     |
| [BulletChart](BulletChart.md)         | component | 2b    |
| [Legend](Legend.md)                   | component | 2b    |
| [Callout](Callout.md)                 | component | 4     |
| [List](List.md)                       | component | 4     |
| [Quote](Quote.md)                     | component | 4     |
| [Divider](Divider.md)                 | component | 4     |
| [Markdown](Markdown.md)               | component | 4     |
| [FilterBar](FilterBar.md)             | component | 3     |
| [PartNav](PartNav.md)                 | component | 3     |
| [Pager](Pager.md)                     | component | 5     |
| [Toc](Toc.md)                         | component | 3     |
| [DocLayout](DocLayout.md)             | layout    | 3     |
| [Frame](Frame.md)                     | layout    | 3     |
| [Part](Part.md)                       | layout    | 3     |
| [Section](Section.md)                 | layout    | 3     |
| [AgentLabel](AgentLabel.md)           | component | 3     |
| [AgentState](AgentState.md)           | component | 3     |
| [ChangePreview](ChangePreview.md)     | component | 3     |
| [InlineDiff](InlineDiff.md)           | component | 3     |
| [ProgressLog](ProgressLog.md)         | component | 3     |
| [ProvenanceBadge](ProvenanceBadge.md) | component | 3     |
| [ReviewPanel](ReviewPanel.md)         | component | 3     |
| [TaskCard](TaskCard.md)               | component | 3     |
| [ToolCallCard](ToolCallCard.md)       | component | 3     |
| [WorkSummary](WorkSummary.md)         | component | 3     |
| [PageTitle](PageTitle.md)             | component | 4     |
| [Dialog](Dialog.md)                   | component | 4     |
| [LineChart](LineChart.md)             | component | 4     |
| [Field](Field.md)                     | component | 4     |
| [EmptyState](EmptyState.md)           | component | 4     |
| [Menu](Menu.md)                       | component | 4     |
| [AppNav](AppNav.md)                   | component | 4     |
| [Breadcrumbs](Breadcrumbs.md)         | component | 5     |
| [Composer](Composer.md)               | component | 4     |
| [Toast](Toast.md)                     | component | 4     |
| [Popover](Popover.md)                 | component | 4     |
| [Disclosure](Disclosure.md)           | component | 5     |
| [StatusBar](StatusBar.md)             | component | 5     |
| [SearchDialog](SearchDialog.md)                 | component | 4     |
| [Tooltip](Tooltip.md)                 | component | 4     |
| [Card](Card.md)                       | component | 4     |
| [CardGrid](CardGrid.md)               | component | 5     |
| [ErrorNote](ErrorNote.md)             | component | 4     |
| [ErrorSummary](ErrorSummary.md)       | component | 4     |
| [AgentLine](AgentLine.md)             | component | 4     |
| [AgentAura](AgentAura.md)             | component | 4     |
| [ChatBubble](ChatBubble.md)           | component | 4     |
| [Checkbox](Checkbox.md)               | component | 4     |
| [Option](Option.md)                   | component | 4     |
| [OptionGroup](OptionGroup.md)         | component | 4     |
| [CheckboxGroup](CheckboxGroup.md)     | component | 4     |
| [ButtonGroup](ButtonGroup.md)         | component | 4     |
| [TextArea](TextArea.md)               | component | 4     |
| [FileField](FileField.md)             | component | 4     |
| [Slider](Slider.md)                   | component | 4     |
| [Select](Select.md)                   | component | 4     |
| [MultiSelect](MultiSelect.md)         | component | 4     |
| [Autocomplete](Autocomplete.md)       | component | 4     |
| [TagField](TagField.md)               | component | 5     |
| [PartMenu](PartMenu.md)               | component | 5     |
| [PartEnd](PartEnd.md)                 | component | 5     |
| [PageFoot](PageFoot.md)               | component | 5     |
| [InlineCommand](InlineCommand.md)     | component | 5     |
| [Kbd](Kbd.md)                         | component | 5     |
| [Tabs](Tabs.md)                       | component | 5     |

## Renamed fixtures

| Component  | Name in the import source                               | Name in this library | "Do not use" word                              |
| ---------- | ------------------------------------------------------- | -------------------- | ---------------------------------------------- |
| Figure     | The "Do not use" word of the term Figure, in lower case | `withSrc`            | The first "Do not use" word of the term Figure |
| ModeSwitch | `otherKey`                                              | `shortcut`           | "Key", a "Do not use" word of the term Legend  |

## Token paths

The specs cite these paths. The rule gives the value. A path with no proposal mark is a token of the `semantic` or the `component` set that `packages/tokens/tokens.json` exports. A path marked Proposal (SQ-6) is not in the token package. [SQ-6](#questions-to-the-owner) asks the owner how these paths come into the token package. This table holds the proposal mark and the link to SQ-6, so a spec cites the path only. `node scripts/spec-check.mjs --tokens` fails when the token package exports a path that this table still marks as a proposal.

### Colour

| Token path                                                                                                          | Rule                           | Role                                                                                               |
| ------------------------------------------------------------------------------------------------------------------- | ------------------------------ | -------------------------------------------------------------------------------------------------- |
| `color.page`                                                                                                        | C-1, C-2: page                 | The page ground                                                                                    |
| `color.surface`                                                                                                     | C-1: surface, C-2: card        | The ground of a card or a panel                                                                    |
| `color.side`                                                                                                        | C-1, C-2: side                 | The ground of the side column                                                                      |
| `color.mesh-spot`                                                                                                   | C-1, C-2: mesh spot            | The contrast reference for text on the mesh. Not a fill                                            |
| `color.mesh.ink`, `color.mesh.ink-soft`, `color.mesh.seal`                                                          | S-2, C-9                       | The 3 fields of the mesh behind a page title                                                       |
| `color.text`                                                                                                        | C-1, C-2: text                 | Text and headings                                                                                  |
| `color.muted`                                                                                                       | C-1, C-2: muted                | Secondary text, labels, the lead                                                                   |
| `color.line`                                                                                                        | L-4: line                      | Dividers, table rows, the edge of a code block. Decoration only                                    |
| `color.subtle`                                                                                                      | C-1, C-2: subtle; L-4: control | The edge of a field, a check box or an outline button, and icons. Not for text                     |
| `color.strong`                                                                                                      | L-4: strong                    | The edge of the selected item                                                                      |
| `color.focus`                                                                                                       | L-4: focus                     | The focus ring                                                                                     |
| `color.seal`                                                                                                        | C-3: the seal                  | The fill of the seal button and the one mark. Not for text                                         |
| `color.on-seal`                                                                                                     | C-1, C-2: on seal              | Text on a seal button                                                                              |
| `color.fill.quiet`                                                                                                  | K-1: the quiet fill            | Ink at 7% of its ground                                                                            |
| `color.fill.quiet-hover`                                                                                            | K-2: quiet button, hover       | Ink at 11%                                                                                         |
| `color.fill.quiet-pressed`                                                                                          | K-2: quiet button, pressed     | Ink at 15%                                                                                         |
| `color.agent.working`, `color.agent.waiting-for-input`, `color.agent.error`, `color.agent.done`                     | C-4                            | The colour of an agent state: the square mark                                                      |
| `color.agent.working-wash`, `color.agent.waiting-for-input-wash`, `color.agent.error-wash`, `color.agent.done-wash` | C-4                            | The wash of an agent state                                                                         |
| `color.chart-context`                                                                                               | K-9                            | Grey ink at 45% of the text colour: the bars and lines of context of a chart                       |
| `color.series.1` to `color.series.6`                                                                                | C-7                            | The 6 chart series colours, with a light value and a dark value. Print keeps the light value (C-8) |
| `color.code.option`, `color.code.name`, `color.code.string`, `color.code.comment` | C-11 | The colours of a part of a code block ([CopyButton](CopyButton.md) Q-10) |

- The token package has no tone colours. The agent colours replace them: only the square mark of a Badge takes the colour of its state (SQ-1, K-3).
- The token package has no link colour. A Link has the text colour and an underline in the seal (SQ-2, K-11).
- The series colours of C-7 are the keys `s1` to `s6` of a Legend ([SQ-3](#questions-to-the-owner)).

### Size, edge and corner

| Token path                    | Rule     | Value                                                |
| ----------------------------- | -------- | ---------------------------------------------------- |
| `space.1` to `space.9`        | L-1      | 3, 5, 8, 13, 21, 34, 55, 89 and 144 px               |
| `side.left`, `side.right`     | S-6      | 0.5 and 0.65: the start width of a side column ([Frame](Frame.md) Q-24) |
| `side.now.left`, `side.now.right` | S-6 | The width that the user chose |
| `height.small`                | L-3      | The height of a small label, for display only: 21 px |
| `height.control`              | L-3, K-1 | The height of a control: 34 px                       |
| `height.large`                | L-3, K-1 | The height of a large control: 55 px                 |
| `size.row.comfortable`        | K-7      | A table row: 55 px                                   |
| `size.row.compact`            | K-7      | A compact table row: 34 px                           |
| `size.icon.inline`            | M-1      | An icon in a control: 16 px. Proposal (SQ-6)         |
| `size.icon.alone`             | M-1      | An icon alone: 20 px. Proposal (SQ-6)                |
| `width.text`                  | L-2, T-2 | A line of body text: 100% of its content ([Part](Part.md) Q-9) |
| `width.measure`               | L-2      | The limit of a lead, a dialog text and a toast: 672 px. A page can also set it for body text |
| `border.width`                | L-4      | 1 px, inside the size                                |
| `focus.width`, `focus.offset` | L-4, K-2 | 2 px and 2 px                                        |
| `radius.small`                | L-5      | 5 px: badge                                          |
| `radius.control`              | L-5      | 8 px: button, field, code block                      |
| `radius.large`                | L-5      | 13 px: large control, card, picture                  |
| `radius.dialog`               | L-5      | 21 px: dialog, sheet                                 |

### Type and motion

| Token path                                                                                                                                                                                          | Rule | Value                                                                                                           |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---- | --------------------------------------------------------------------------------------------------------------- |
| `font.sans`                                                                                                                                                                                         | T-1  | All text                                                                                                        |
| `font.mono`                                                                                                                                                                                         | T-1  | Code only: file names, commands, diffs                                                                          |
| `type.display.*`, `type.title.*`, `type.h1.*`, `type.h2.*`, `type.h3.*`, `type.h4.*`, `type.figure.*`, `type.lead.*`, `type.body.*`, `type.small.*`, `type.label.*`, `type.button.*`, `type.code.*` | T-2  | One type role: `size`, `line-height`, `weight` and `letter-spacing`. The CSS variables are `--ui-type-<role>-*` |
| `duration.hover`, `easing.hover`                                                                                                                                                                    | M-3  | 150 ms, the fade of a fill                                                                                      |
| `duration.enter`, `easing.enter`                                                                                                                                                                    | M-3  | 200 ms, new content rises 10 px                                                                                 |
| `duration.menu`, `easing.menu`                                                                                                                                                                      | M-3  | 450 ms, a menu or a popover opens                                                                               |
| `duration.working`, `easing.working`                                                                                                                                                                | M-3  | 2 s, one pass of the light band of the working text                                                             |

## Questions to the owner

These questions touch more than one spec. A spec cites the ID. The owner answered SQ-1, SQ-2, SQ-4 and SQ-5 on 2026-12-21 and SQ-3 on 2026-12-22. A rule of `docs/design/` now gives each value. The design guide answers SQ-7. SQ-6 is open.

| ID   | Question                                                                                                                                                                                                                                                                                                                                                                                    | Options from the rules                                                                                                                                                                             | Specs                                              | Answer                                                                                                                                                                                                                                                           |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SQ-1 | No rule gives the colours of the 4 tones `pass`, `fail`, `warn` and `neutral`                                                                                                                                                                                                                                                                                                               | A: use the agent state colours of C-4: `pass` as done, `fail` as error, `warn` as waiting for input, and `neutral` as muted ink. B: text in ink, and only the square mark of K-3 in the C-4 colour | Badge, DataTable                                   | Answered B, 2026-12-21. Rule K-3: the text is ink. Only the square mark takes the colour of the state: `pass` done, `fail` error, `warn` waiting for input. `neutral` has no mark and muted text                                                                 |
| SQ-2 | No rule gives the look of a Link. C-3 says that the library has no seal text                                                                                                                                                                                                                                                                                                                | A: text colour with an underline in the control colour of L-4. B: text colour with an underline in the seal, because an underline is a mark                                                        | Link, Toc, PartNav                                 | Answered B, 2026-12-21. Rule K-11: the text colour and an underline in the seal. The underline is a mark, so C-3 holds                                                                                                                                           |
| SQ-3 | K-9 gave grey ink at 22% for context and the seal for the one value. No rule gives the 6 series colours of the vocabulary                                                                                                                                                                                                                                                                   | A: the charts use only grey ink and the seal, and the series colours leave the vocabulary. B: a review board for 6 series colours                                                                  | BarChart, BulletChart, Legend                      | Answered B, 2026-12-21: board R-8 of [the colour references](../docs/references/colour.md). The owner picked set D on 2026-12-22, with one value for each mode. Rule C-7 gives the 6 series colours. The keys `s1` to `s6` of a Legend show series 1 to 6 of C-7 |
| SQ-4 | K-1 has 2 kinds of button: seal and quiet. The vocabulary has the variants `plain` and `chip`                                                                                                                                                                                                                                                                                               | A: `plain` is the quiet button of K-1, and a new variant gives the seal button. B: a separate prop for the seal, with `plain` and `chip` kept as they are                                          | Button, CopyButton, FilterBar                      | Answered B, 2026-12-21. Rule K-1: a separate prop turns on the seal look. `plain` and `chip` stay as they are                                                                                                                                                    |
| SQ-5 | K-2 gives the look of a press, not of a Button in the state `pressed` (turned on). No rule gives the turned-on look of a chip                                                                                                                                                                                                                                                               | A: the strong edge of L-4, "the selected item". B: an ink fill, as the checked box of K-4                                                                                                          | Button, FilterBar                                  | Answered B, 2026-12-21. Rule K-1: a chip that is turned on has an ink fill, as the checked box of K-4                                                                                                                                                            |
| SQ-6 | The token package exports the colour roles, the agent colours, the spacing scale and the fonts. It also exports the focus ring colour, the strong edge, the quiet fills, the row heights and the type roles. No path of the token package gives the icon sizes. The measure is `width.measure` since W2-3b, the value of L-2. The specs cite the proposal paths of the token table for them | A: the token package adds the proposal paths of the token table. B: the token package adds other paths, and the specs change to match them                                                         | Each spec that cites a path marked Proposal (SQ-6) | Open for the icon sizes. Option A holds for the measure (`width.measure`, the value of L-2, W2-3b). Option A holds for the component tokens and the type tokens: the owner verdicts of 2026-12-22 in [taste.md](../docs/references/taste.md)                     |
| SQ-7 | Closed. A site sets the roles Small, Label and Code to 14 px, because 13 px was hard to read. T-2 has 13 px | Owner answer, 2026-12-28: "check design guide". T-2 keeps 13 px as the one small step, and no size is between 2 steps. The owner chose it on 2026-12-22: "Name 13 px as exception". So 13 px stays, and the site removes its 14 px. A page that needs a larger text uses Body |
