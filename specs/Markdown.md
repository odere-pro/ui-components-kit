---
description: "The spec of the Markdown component: it draws a Markdown text with the components of the library, and never writes the HTML of the text."
tags: [spec, component]
timestamp: 2026-12-23T16:00:00Z
---

# Markdown

Bottom line: the Markdown component reads a Markdown text and draws each part of it with a component of the library. The text can come from any repository. 1 text is 1 wrapper, and all in it behaves as the same parts in a page that you write by hand.

## Purpose

- The page gives the text of a Markdown file in the prop `text`. The component draws the full text, with no work on the file.
- It reads GitHub Flavored Markdown: tables, task lists, footnotes, callouts and front matter. The package `@odere-pro/ui-components-kit-markdown` does the reading ([ADR 0021](../docs/adr/0021-markdown-package-with-a-safe-tree.md)).
- It cannot correct a fault of the text: a skipped heading level, a picture with no alternative text or a vague link text. An HTML table or an HTML heading shows as plain text.
- A link with no words takes its address as its name. The second code block under a heading has a number in its name.
- It is safe with a text that nobody checked. The component writes no HTML of the text. A link with an address such as `javascript:` shows as its text only.
- A comment does not show. An HTML tag does not show, and the text in it does. A tag `<br>` is a line break.
- An `<a id="…">` or a `{#id}` at the end of a heading or a paragraph is an anchor, so a link to it works.
- A picture of another site is a Link, until `figureHosts` holds the host of the site. Else the site could see who reads the page.
- A code block shows as code. 2 languages have their own look: a `diff` block shows its removed and added lines, and a `csv` block shows a table. Mermaid text is not drawn. A page can give its own component for a code block.
- A code block with a language has the class `language-<name>` on its `code` element, such as `language-bash`. The name is the first word after the 3 backticks, in lower case. A highlighter of the page reads the class (Q-17).
- The class has only letters, digits and the characters `+`, `#`, `-` and `_`. With another character in the name, or with no name, the `code` element has no class. So a text that nobody checked cannot write another class.
- The component colours no code. The highlighter writes the `span` elements that [CopyButton](CopyButton.md) describes, and the theme gives their colours (C-11, Q-17).
- A short ID or a short file name stays on 1 line. It does not break at its hyphen (Q-18). See [Short IDs and file names](#short-ids-and-file-names).
- A cell of a table with 32 characters or less stays on 1 line. The component counts the text of the cell with no Markdown signs, and writes `data-short` ([Table](Table.md) Q-19).
- Code in a line has the font, the size and the weight of its text. It is in italics and has the colour `color.code.option` (T-1, Q-20). A code block keeps the Code role.
- With `texts.headingLink`, each heading of level 2 and 3 has the heading link of the [Section](Section.md) (Q-21). The level is the one of the text, also with `level: 2`. The text holds `{heading}`, such as "Link to {heading}".
- A command that the reader can run is a code block, or an [InlineCommand](InlineCommand.md) when it is in a sentence. Markdown does not tell a command from other code, so a page in Astro gives its own component for `code`.
- Markdown has no form for the keys of the keyboard, and the component drops the tag `<kbd>`. A page that shows keys writes a native `kbd`.
- The component holds no fixed text. The prop `texts` gives each one.
- Screen reader: the text is 1 `article` with the title of the text as its name. Each heading, list, table and link has its native element. A Table takes its name from the heading above it. A footnote number reads as "Footnote 1".
- Keyboard: the Tab key stops at each Link, CopyButton and Table, in the order of the text.

### One text is one wrapper

- The root is an `article`. It has the name of the title of the text, and no name when the text has no title. An `article` is not a landmark, so a chat with many answers does not fill the list of landmarks. The Part and the Section have no landmark too ([Part](Part.md) Q-5, [Section](Section.md) Q-3).
- Each heading of level 2 starts a [Section](Section.md) that holds the text up to the next heading of level 1 or 2. So the Toc, the PartNav and `scrollspy` read a Markdown text as they read a Part.
- With `part`, the root is a Part for `scrollspy`. Give the same number to the [Toc](Toc.md) and the [PartNav](PartNav.md). The link of the PartNav goes to the `id` that the page gives to the root. With no `part`, the Sections of a text in a Part are the Sections of that Part.
- `level` continues the headings of the page. With `level: 2`, the title is an `h2` and each Section has an `h3`. Use it when the page has an `h1` and shows the title of the text too, and for an answer under the `h2` of a chat. Each heading takes the type role (T-2) and the space (L-1) of the level that it gets in the page, so it is never larger than the heading above it. A heading never goes past `h6`.
- A link to a heading, a Section, an anchor or a footnote moves the scroll and the focus to it. The target has `tabindex="-1"`, as the `main` of the [Frame](Frame.md). So a screen reader reads from there, and the next Tab goes on from there. Tab itself does not stop on it.
- On the top bar step, the Frame keeps the target out from under its top bar.
- The space between 2 blocks is 21 px, and the space above a Section with an `h2` is 89 px, as between 2 Sections that a page writes (L-1). With `level: 2`, the Section has an `h3` and 55 px above it. A Section directly under the title is 34 px below it, as in a Part ([Part](Part.md) Q-7). 2 texts one after the other are 89 px apart. With a `part`, they have a divider between them too, as 2 Parts ([Part](Part.md) Q-2).
- 2 texts on 1 page do not share an id. When a text has an id that an earlier text of the page has, each id of it gets a prefix such as `text-2-`. The links in the text follow. A page that links to a place in the second text sets `idPrefix`, so the id is fixed.
- A `tree` keeps the ids that it has. When 2 trees are on 1 page, give each its own `idPrefix` in `parseMarkdown`.

### Short IDs and file names

The component puts a short ID or a short file name of a text in a `span` with the attribute `data-unbroken`. The style gives it `white-space: nowrap`.

| Form | What it is | Example |
|---|---|---|
| ID | A capital letter, then capital letters and digits, then 1 or more groups of a hyphen, optional capital letters and digits | `R-M10`, `WCAG-2-4` |
| File name | A name with a hyphen, a dot and an ending of 2 to 5 small letters | `write-a-spec.md` |

- Each form has 24 characters or less. A longer one can break, so a phone of 320 px does not scroll to the side.
- A part of a path or of a longer word is not a short ID. `docs/write-a-spec.md` can break.
- Code in a line, a code block and an address keep their own wrap.
- In an `h1`, an `h2` and an `h3`, a short ID goes to the next line as 1 piece. It breaks only when it is wider than the line, so a large title does not scroll the page of a phone to the side.
- The limit of 24 characters is one constant of the package `markdown`. It is not a token (Q-18).

### What draws each part

The column "Node" is the name of the node in the tree. The prop `components` takes it as a key.

- Each node has a page in Storybook, in the group `Compositions/Markdown/Component mapping`. The page has the name of the Markdown form, with the component in brackets. A test fails when a node of the tree has no page.
- GitHub Flavored Markdown writes some forms in 2 or more ways. Each way gives the same node: a heading with a line under it, a code block with an indent, a link with its address in another place, and an address alone in the text.

| Node | Markdown | Component or element |
|---|---|---|
| `heading` | Heading of level 2 that is not in a quote or a list | [Section](Section.md), with the heading as its title |
| `heading` | Another heading | `h1` to `h6` with an `id` |
| `paragraph` | Paragraph | `p` |
| `plain` | Text of a list item | The text |
| `list` | List | [List](List.md), with bullets or numbers |
| `list` | Task | [List](List.md) with the look of the [Checkbox](Checkbox.md) (K-4), and the text `done` or `open` for a screen reader |
| `table` | Table | [Table](Table.md) with rich cells. The name is hidden, because the heading above shows it |
| `dataTable` | Code block with the language `csv` | [DataTable](DataTable.md) with a hidden name. A text that `csv-table` refuses shows as a code block |
| `diff` | Code block with the language `diff` | The lines of the [InlineDiff](InlineDiff.md) (A-5) with a [CopyButton](CopyButton.md), and no decision |
| `codeBlock` | Code block of another language | [CopyButton](CopyButton.md) over `pre` and `code`. The heading above is its `description` |
| `figure` | Picture alone in its paragraph | [Figure](Figure.md). The Markdown title is the caption |
| `inlineFigure` | Picture in a line | `img` |
| `quote` | Quote | [Quote](Quote.md) (K-13) |
| `callout` | Quote that starts with `[!word]` | [Callout](Callout.md) with the word of the text |
| `divider` | `---` | [Divider](Divider.md) |
| `slot` | `<!-- slot: name -->` on its own line | The part that the page gives for the name (Q-23) |
| `link` | Link | [Link](Link.md). A link to another site is external |
| `noteRef` | Footnote | A Link in `sup`, and a [List](List.md) at the end with a Link back for each reference |
| `anchor` | `<a id="…">` or `{#id}` | An empty `span` with the `id` |
| `strong` | Strong text | `strong` |
| `emphasis` | Emphasis | `em` |
| `deleted` | Deleted text | `del` |
| `code` | Code in a line | `code` |
| `break` | Line break | `br` |
| `text` | Text | The text |

### The mapping of the library

Each part of the library has 1 row. The column "Use" has 4 values:

- Component: the text draws the component itself.
- Look: the text has the look of the component. The component is a control, and the reader of a text has nothing to control.
- Page: the page adds the component, and the tree gives the data.
- None: Markdown has no form for it.

| Library part | Use | Markdown form, or the reason |
|---|---|---|
| Callout | Component | `> [!NOTE]` |
| CopyButton | Component | A code block |
| DataTable | Component | A code block with the language `csv`. A column with a number in each cell, but not the first column, has the look of a number (K-7) |
| Divider | Component | `---` |
| Figure | Component | A picture alone in its paragraph |
| Link | Component | `[label](address)`, a footnote number and the way back |
| List | Component | `- item`, `1. item`, `- [x] task`, and the footnotes |
| Quote | Component | `> text` |
| Section | Component | A heading of level 2 and the text under it |
| Table | Component | A table |
| VisuallyHidden | Component | For a screen reader: the state of a task, the word of a changed line, the word before the number of a footnote and the name of a table |
| Checkbox | Look | `- [x]`. A reader cannot change the file, so it is not a live control |
| InlineDiff | Look | A code block with the language `diff`. Accept and Reject need an app that changes the file |
| Toc | Page | `tree.sections` is its `items`. A list of links in the text stays a list, because the text can add words to it |
| DocLayout | Page | `tree.title` is its `title`, with `omitTitle` on the Markdown |
| PartNav | Page | `tree.title` is the `label` of a link to the `id` of the root |
| Pager | None | A Markdown text shows each row of its table. A page can put a Pager under a list of its own |
| PartMenu | Page | `tree.sections` is its `items`, as for the Toc. It shows them on a small screen |
| Part | None | The root behaves as a Part. A Part needs a kicker, and Markdown has none |
| PartEnd | None | It links to the part before and the part after. A file does not know its place between other files |
| PageFoot | None | Front matter can hold the version and the date. `tree.frontMatter` gives the text to the page |
| PageTitle | None | It has a mesh, and a document has none, except the landing area of a site (S-2). The title of a text is an H1 (T-3) |
| Lead | None | Markdown does not mark the opening sentence. The first paragraph of a file can be a row of badges or 10 lines |
| Kicker | None | Front matter can hold it, and its names are different in each repository. `tree.frontMatter` gives the text to the page |
| Frame | None | It is the page around the text |
| Card | None | Markdown has no group of blocks with an edge. A quote is a [Quote](Quote.md) (K-13) |
| Badge | None | A badge of a README is a picture with a link. It has no tone in the text |
| StatTiles | None | It needs a value and a label for each tile |
| BarChart | None | It needs a value for each bar, and Markdown has no chart. Mermaid stays code |
| BarList | None | It needs a value for each row. A list of Markdown has only texts |
| BulletChart | None | As the BarChart |
| LineChart | None | As the BarChart |
| Legend | None | It needs a chart |
| ProgressBar | None | It needs a value that changes |
| Button | None | A text has no action. A Link goes to a page |
| ButtonGroup | None | As the Button |
| ModeSwitch | None | It changes the page, not the text |
| Menu | None | It needs actions |
| Popover | None | It needs a control that opens it. A footnote goes to its text |
| Disclosure | None | `<details>` is not GitHub Flavored Markdown, so each text shows open |
| StatusBar | None | It needs the state of the app |
| Tooltip | None | It needs a control. The title of a link is not shown, because a touch screen cannot show it |
| Dialog | None | It needs an action of the app |
| SearchDialog | None | It needs the pages of the app. The page can use `tree.headings` as its data |
| Toast | None | It needs an event of the app |
| InlineCommand | None | Code in a line can be a name or a value. Markdown does not say that it is a command to copy |
| Kbd | None | Markdown has no mark for a key. Code in a line does not say that it is a key |
| AppNav | None | It is the navigation of the app |
| Tabs | None | Markdown has no form for views in the same place. The page shows each text below the one before it |
| Breadcrumbs | None | They show the place of a page in the app. A file does not know its place between other files |
| CardGrid | None | It arranges the parts of an overview of an app. A file has its parts in the order of its text |
| FilterBar | None | It needs the filters of the page. A page can put a DataTable of its own next to it |
| Field | None | Markdown has no form |
| Option | None | As the Field |
| OptionGroup | None | As the Field |
| CheckboxGroup | None | As the Field. A list of tasks shows a state and asks for nothing |
| TextArea | None | As the Field |
| FileField | None | As the Field |
| Slider | None | As the Field |
| Select | None | As the Field |
| MultiSelect | None | As the Field |
| Autocomplete | None | As the Field |
| TagField | None | As the Field |
| Composer | None | As the Field |
| EmptyState | None | An empty text draws an empty root. The page knows why it is empty |
| ErrorNote | None | It needs an action that tries again. `> [!ERROR]` is a Callout |
| ErrorSummary | None | As the Field. It lists the errors of a form |
| ChatBubble | None | It needs a writer. The page puts a text in it |
| AgentAura | None | It shows the work of an agent, not its text |
| AgentLabel | None | It needs the name of an agent |
| AgentLine | None | It needs the state of an agent |
| AgentState | None | It needs the state of an agent |
| ProvenanceBadge | None | It needs the name of the writer. The page puts it above an answer |
| ProgressLog | None | It needs the steps of an agent |
| WorkSummary | None | It needs the run of an agent. `<details>` is not GitHub Flavored Markdown, so its text shows open |
| ToolCallCard | None | It needs the call of a tool |
| TaskCard | None | It needs a decision of the user |
| ChangePreview | None | It needs a decision of the user. A `diff` block has the lines only |
| ReviewPanel | None | It needs a decision of the user |

### Slots

- A comment on its own line, such as `<!-- slot: orders -->`, is the place of a live part of the page. The page gives the part for the name, and the component puts it between the 2 blocks (Q-23).
- A name starts with a letter. It has letters, digits, `-` and `_`. A comment with another form is a usual comment and does not show.
- A slot also works in a list, a quote, a callout and a footnote. A comment inside a sentence is not a slot.
- When the page gives no part for a name, nothing shows. In another reader of Markdown, the comment does not show either.
- The text only picks a name. It gives no prop and no HTML to the part. So a text that nobody checked can show only the parts that the page gave, and it can show 1 of them 2 times. Give a part an effect only if that is safe for the text.
- Astro: a named slot with the name of the comment. Svelte: the snippet `slotContent` gets the name. React: the prop `slotContent` is a function that gets the name and gives a node.
- The space above and below the part is 21 px, as for each block. The part has the full width of the text.

### Astro

- The Astro component has 3 more props, because a function and a tree are not values of the core contract.
- `tree`: a tree that `parseMarkdown` gave, in place of `text`. Use it when the page needs the title or the headings, for example for a Toc.
- `resolve`: a function that changes a relative address, for example `guide.md` to a route. It gets the address and its use, `link` or `figure`.
- `components`: a component of the page for a node, for example `{ codeBlock: Diagram }`. It gets the props `node` and `texts`, and its content in the default slot.
- With `tree`, give `resolve`, `figureHosts` and `idPrefix` to `parseMarkdown`. The build stops when the component gets one of them with a tree.
- `tree.sections` has the `id` and the label of each Section. A heading of level 2 in a quote or a list is not a Section, so it is not in the list.
- With an own component for `heading`, the text has no Section. The own component writes the `id` and `data-section`.

## Anatomy

| Part | Definition |
|---|---|
| root | An `article` that holds the blocks before the first Section, each Section and the footnotes |
| Section | A heading of level 2 and each block up to the next heading of level 1 or 2 |
| block | A heading, a paragraph, a list, a Table, a code block, a DataTable, a diff, a quote, a Callout, a Figure, a slot or a divider |
| footnotes | A `div` with `role="group"` and the name `texts.footnotes`, under a line at the end. Only when the text has a footnote |

- A slot is a `div` with `data-part="slot"`, only when the page gives a part for a name. For a name with no part, it is empty and does not show. At another place than the start or after the title, it can change the space to the next block, so give a part for each name. The other content comes from the text.

## Props

| Prop | Values | Default | Definition |
|---|---|---|---|
| `text` | `string` | None | The Markdown text. The page gives it, or a `tree` in Astro |
| `texts` | `{ copy, externalHint, table, footnotes, footnote, back, done, open, added?, removed?, headingLink? }`, required | None | Each fixed text. See the table under this one |
| `part` | `string` | None | The number of the part, for a [Toc](Toc.md) with the same `part`. The behaviour `scrollspy` then marks the heading in view |
| `omitTitle` | `boolean` | `false` | Leaves out the first `h1`. Use it when the page shows the title, for example in a [DocLayout](DocLayout.md) |
| `level` | `1` or `2`: a `number` | `1` | The level of the title of the text. With `2`, each Section has an `h3` |
| `idPrefix` | `string` | None | Goes before each id and before each link to a place in the text. Use it when a page links to a place in the second text. An empty string is the same as no value |
| `figureHosts` | `string[]` | None | The hosts of other sites that a picture can come from |

| Text | Use |
|---|---|
| `copy` | The 4 texts of each [CopyButton](CopyButton.md): `label`, `done`, `error` and `errorLabel` |
| `externalHint` | The new tab text of an external [Link](Link.md) |
| `table` | The name of a table with no heading above it |
| `footnotes` | The name of the list of footnotes |
| `headingLink` | The name of the heading link, with `{heading}` in it. Optional. Without it, no heading has the link (Q-21) |
| `footnote` | The word before the number of a footnote, for a screen reader |
| `back` | The Link from a footnote back to the text |
| `done`, `open` | The state of a task, for a screen reader |
| `added`, `removed` | The word before a changed line of a `diff` block, for a screen reader. Optional. Without the 2 words, a `diff` block shows as code with its signs |

- The core function `markdownProblems` refuses an empty word in `texts`, a `texts.headingLink` with no `{heading}`, a `level` other than 1 or 2 and an `idPrefix` that is not an id. The build stops with the problem. With no `text` and no `tree`, the component draws no block.

## States

The component has no state. Each Link, CopyButton and Table in it has its own states. A heading, a Section or a footnote that a link of the keyboard goes to shows the focus ring until the focus moves on (L-4). The ring of a Section is around its title. The ring of an anchor is around its place in the line, or around the next block when the anchor stands alone.

## Tokens

The style reads only `--ui-*` variables. Each component in the text reads its own.

| Token path | Variable | Value | Rule | Use |
|---|---|---|---|---|
| `space.8` | `--ui-space-8` | 89 px | L-1 | Above an `h1`, a Section with an `h2` and a second text |
| `space.7` | `--ui-space-7` | 55 px | L-1 | Above an `h3` and a Section with an `h3`, around a divider, above the footnotes, and under the line between 2 texts with a `part` |
| `space.6` | `--ui-space-6` | 34 px | L-1 | Above an `h4`, an `h5` and an `h6`. From the title to a Section directly under it |
| `space.5` | `--ui-space-5` | 21 px | L-1 | Between 2 blocks, from a heading to its text, and above a heading of level 3 to 6 straight after an `h2` or `h3` |
| `width.text` | `--ui-width-text` | 100%. A page can set `var(--ui-width-measure)`, 672 px (Q-19) | L-2, T-2 | The largest width of a paragraph, a list, a quote, a Callout and the footnotes |
| `focus.width`, `focus.offset`, `color.focus` | `--ui-focus-width`, `--ui-focus-offset`, `--ui-color-focus` | 2 px, 2 px, the focus colour | L-4 | The ring of a heading or a footnote that a link goes to |
| `border.width` | `--ui-border-width` | 1 px | L-4 | The line above the footnotes and the line between 2 texts with a `part` |
| `color.line` | `--ui-color-line` | Light `#D5D4D0`, dark `#333333` | L-4 | The line above the footnotes and the line between 2 texts with a `part` |
| `color.text` | `--ui-color-text` | Light `#0D0D0D`, dark `#F5F5F5` | C-1, C-2 | The text |
| `color.muted` | `--ui-color-muted` | Light `#5C5C5A`, dark `#8F8F8F` | C-1, C-2 | The footnotes |
| `color.code.option` | `--ui-color-code-option` | C-11 gives each mode | C-11, T-1 | Code in a line (Q-20) |
| `font.sans` | `--ui-font-sans` | Geist | T-1 | All text that is not code |
| `type.body.*` | `--ui-type-body-*` | 16 px, line height 26 px, weight 400 | T-2 | The text |
| `type.small.*` | `--ui-type-small-*` | 13 px, line height 21 px | T-2 | The footnotes and the number of a footnote |
| `type.h2.*` | `--ui-type-h2-*` | 42 px, line height 48 px | T-2 | An `h1` in a narrow Frame, as in the DocLayout |

- The headings take the type roles of the theme, and strong text takes its weight from it (T-2).

## Design rules

| ID | How the component meets the rule |
|---|---|
| DS-1 | Native elements for each part of the text. The heading levels are the levels of the text, plus 1 with `level: 2`, so the writer of the text sets the outline and the page sets its start. A link to a place moves the focus there (WCAG 2.4.3). The check box of a task is a drawing with a text for a screen reader, not a control, because the reader cannot change the file. The page reflows at 320 CSS px. Only a Table scrolls in its own box |
| DS-2 | `color.text` on `color.page` is 17.66:1 light and 16.44:1 dark. `color.muted` on `color.page` is 6.09:1 and 5.54:1. `color.subtle` on `color.page` is 3.35:1 and 3.46:1, over the 3:1 for a part that is not text (C-5) |
| DS-3 | The style uses only the variables of the section "Tokens" |
| DS-4 | The spec uses the terms Markdown, Section, Part, Callout, Link, Table, DataTable, CopyButton, Figure, Toc, PartNav, DocLayout and slot. The vocabulary has Markdown and Callout |
| DS-5 | A root with a `part` takes the focus from a link to it, as a [Part](Part.md), and shows the ring around its title, or around the text when the page shows the title. A title in a `header` of the root counts too, so a root that is also a Part has no ring around the full part (Q-22). A root with no `part` takes no focus. Each Link, CopyButton and Table shows its own ring. A heading, a Section or a footnote shows the ring after a link of the keyboard goes to it |
| DS-6 | A Link in a line of text is an inline target. A CopyButton is 34 px high |
| DS-7 | The style has no transition and no animation |

## Fixtures

| Fixture | Props | Shows |
|---|---|---|
| `default` | `text`: one paragraph with a link and code, `texts` | A paragraph |
| `elements` | `text`: one of each element, `texts`, `idPrefix: "elements-"` | Each row of the table "What draws each part", but no picture and no language of its own |
| `omitTitle` | `text`: a title and a paragraph, `texts`, `omitTitle: true` | The text with no `h1` |
| `codeBlocks` | `text`: a `diff` block and a `csv` block, `texts`, `idPrefix: "code-"` | The look of a change, and a DataTable |
| `underTitle` | `text`: a title and a heading of level 2, `texts`, `level: 2` | An `h2` and an `h3`, for a page that has an `h1` |
| `inPart` | `text`: 2 headings of level 2, `texts`, `part: "1"` | The headings that a Toc can mark |

These cases are not fixtures of the core contract. A story or a test sets them.

| Case | Props | Shows |
|---|---|---|
| `language` | `text`: a `bash` block, a block with the language `a"b` and a block with no language, `texts` | The first `code` element has the class `language-bash`. The 2 others have no class (Q-17) |
| `shortIds` | `text`: a paragraph with `R-M10`, `write-a-spec.md`, `docs/write-a-spec.md` and an ID of 25 characters, `texts`, in a frame of 320 px | The first 2 stay on 1 line. The last 2 can break, and the page does not scroll to the side (Q-18) |
| `shortCells` | `text`: a table with a cell of 32 characters and a cell of 33 characters, `texts` | Only the first cell has `data-short` ([Table](Table.md) Q-19) |
| `fullWidth` | As `elements`, in a frame of 1280 px | The text is as wide as the tables (Q-19) |
| `shortLines` | As `fullWidth`, in an element that sets `--ui-width-text: var(--ui-width-measure)` | The text is 672 px wide or less (Q-19) |
| `inlineCode` | `text`: a paragraph, a heading of level 3 and a table cell, each with code in a line, `texts` | The code has the font and the size of its text, italics and the colour of C-11. In a Link, it has the colour of the Link (Q-20) |
| `headingLinks` | As `inPart`, with `texts.headingLink: "Link to {heading}"` | The sign `#` after each title on hover and with the keyboard focus. A test reads its name (Q-21) |
| `slotContent` | `text`: a report with 3 slot comments. The page gives a [StatTiles](StatTiles.md) and a [Button](Button.md), and no part for the third name | The 2 parts are 21 px from the text. The third name shows nothing (Q-23) |
| `emptySlots` | `text`: a slot comment with no part above the title, and 1 between the title and the first section | The title is at the top, and the section is 34 px under it, as with no comment (Q-23) |
| `partFocus` | A root with the classes `ui-part` and `ui-markdown` and its `h1` in a `header`. The test goes to it with a link of the keyboard | The ring is around the title. No ring is around the part (Q-22) |

- The tests check the 10 cases in each library. The text that a screen reader gets and the text that a user copies do not change with `data-unbroken`.

## Questions to the owner

| ID | Question | Options |
|---|---|---|
| Q-1 | Closed. Which files must the component read? | Owner answer, 2026-12-22: "It does not matter, it can be any repository" |
| Q-2 | Closed. A cell of a Table held text only | Owner answer, 2026-12-22: a cell can hold links, code and strong text ([Table](Table.md) Q-11) |
| Q-3 | Closed. Markdown gives a table no name, and a Table needs one | Owner answer, 2026-12-22: the heading above names the table for a screen reader, and nothing more shows |
| Q-4 | Closed. No rule gave the look of a quote | Owner answer, 2026-12-22: a 1 px line at its start (K-13). Its grey is open: [Callout](Callout.md) Q-2 |
| Q-5 | Closed. L-1 named no space for a heading level | Owner answer, 2026-12-22: 89 px above an `h2`, 55 px above an `h3` and 34 px above a smaller heading (L-1). The option of 1 step less for each, 55, 34 and 21 px, is not picked |
| Q-6 | Closed by Q-20. T-2 gives code 13 px. Code in a heading of 42 px then looks too small | Code in a line takes the size of its text, also in a heading |
| Q-7 | K-10 gives a picture a frame and corners. A picture in a line of text is often a badge or a small icon | A: no frame and no corner in a line of text. B: the look of K-10 in each place. The style uses A until the owner answers |
| Q-8 | No rule gives the look of footnotes | A: Small, 13 px, in the muted colour. B: Body in the text colour. The style uses A until the owner answers |
| Q-9 | Closed. Strong text had weight 500 in this component only, and 700 in a Table or a Callout on its own | Owner answer, 2026-12-22: 500 in each component (T-2) |
| Q-10 | No rule tells if a `csv` block is data or an example of a file | A: a DataTable. B: a code block that the reader can copy. Built as A |
| Q-11 | A-3 gives the text of an agent muted ink. A Markdown text has the text colour | A: an answer in a chat keeps the text colour, so headings, code and tables stay clear. B: muted. Built as A |
| Q-12 | L-1 gives 89 px above each heading of level 2. A Part has 34 px from its title to its first Section ([Part](Part.md) Q-7) | A: 34 px when the Section is directly under the title. B: 89 px in each place. Built as A |
| Q-13 | A page written by hand has no rule for the space between 2 blocks of a Section. The browser gives 16 px, and 0 px between 2 components | A: the Section, the Part and the DocLayout give 21 px (L-1), as this component. B: the page gives the space. Built as B, because A moves each page of the guide |
| Q-14 | L-1 gives 55 px above a heading of level 3 in a Markdown text. It does not say if the level is that of the file or that of the page. The [Section](Section.md) has 89 px above each Section, also with an `h3` | A: the level of the page, so 55 px with `level: 2`. B: the level of the file, so 89 px. Built as A |
| Q-15 | No rule gives the headings of an answer in a chat | A: the chat has an `h2` for its name, and the answer has `level: 2`, so its headings start at H3, 26 px. B: H4, 16 px, for a narrow chat. Built as A |
| Q-16 | L-1 gives 55 px or 34 px above a heading of level 3 to 6, with no exception. A heading straight after an `h2` or an `h3` has 21 px here | A: 21 px, because the 2 headings belong together. B: the space of L-1 in each place. Built as A |
| Q-17 | Closed. The tree has the language of a code block, and the markup lost it. So a page could not colour the code | Owner answer, 2026-12-27: "Colour tokens in the kit". The markup has `language-<name>`, the library gives the colours, and the app brings the highlighter ([CopyButton](CopyButton.md) Q-10) |
| Q-18 | Closed. A browser breaks a line at a hyphen, so `R-M10` showed as "R-" and "M10" | Owner answer, 2026-12-27: approved in the plan of the site improvements. An ID or a file name of 24 characters or less stays on 1 line |
| Q-19 | Closed. A page with wide tables had text of 672 px next to tables of the full width | Owner answer, 2026-12-28: "full width". It is the default. A page that wants short lines sets `--ui-width-text: var(--ui-width-measure)` on the element around its content (L-2). This replaces the answer of 2026-12-27, where 672 px was the default |
| Q-20 | Closed. Code in a line had the font Fragment Mono at 13 px and looked smaller than its text | Owner answer, 2026-12-28: "do not change the font, a little different colour and the cursive is fine". T-1 has the rule. The colour is that of an option (C-11). Geist has no italic drawing, so the browser slants the letters |
| Q-21 | Closed. A reader could not link to a heading of a text | Owner answer, 2026-12-28: "Accept all". The heading link of the [Section](Section.md), only with `texts.headingLink` |
| Q-22 | Closed. A root that is also a Part drew the ring around the full part, because its style looks for a title only as a direct child | L-4 puts the ring on the title. So this is a fault, not a choice |
| Q-23 | A page could not put a live part between 2 blocks of a text | Open. A: a comment with the word `slot` and a name. Other readers of Markdown do not show it. B: a code block with the language `slot`. Other readers show it as code. Built as A |
