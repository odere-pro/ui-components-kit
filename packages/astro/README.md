# @odere-pro/ui-components-kit-astro

The Astro components of [ui-components-kit](https://github.com/odere-pro/ui-components-kit): controls, tables, charts, page layouts and parts for work with an agent. The package needs Astro 7.

## Components

<!-- components:start -->

The package has 78 components. [See each one in the Storybook](https://odere-pro.github.io/ui-components-kit/astro/), with its variants and states. Select a name to open that component.

### Actions

| Component | What it is for |
|---|---|
| [Button](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-button--default) | A control that starts an action on the page: save, delete, run, open a dialog. |
| [ButtonGroup](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-button-group--default) | A named row of Buttons that belong together: the actions of 1 item, or Buttons that are on or off. |
| [CopyButton](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-copybutton--default) | A button in the corner of a code block that copies its text and tells the user the result. |
| [Disclosure](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-disclosure--default) | A short label that shows and hides 1 block of more detail, in its place in the page. |
| [InlineCommand](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-inlinecommand--default) | A command in a sentence that the user copies with one press. |
| [Link](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-link--default) | A text that takes the user to another page, another site or another place on the page. |
| [ModeSwitch](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-modeswitch--default) | A button that changes the page between the dark mode and the light mode, and keeps the choice for the next visit. |
| [Tabs](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-tabs--default) | A row of names that shows 1 of several views in the same place, or links to sister pages. |

### Forms

| Component | What it is for |
|---|---|
| [Autocomplete](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-autocomplete--default) | A text field with suggestions that filter while the user types, for a list that is too long to read. |
| [Checkbox](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-checkbox--default) | A box that turns one option of a form on or off, or picks many options of a group. |
| [CheckboxGroup](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-checkbox-group--default) | A question with a short list of answers in a form, where the user picks as many as needed. |
| [ErrorSummary](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-error-summary--default) | The errors of a form in one block at its top, with a link to each field. |
| [Field](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-field--default) | A form field for a short text, a number, a day or a time, with its label, help text and error message. |
| [FileField](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-file-field--default) | A form field where the user chooses 1 or more files, on the native file input of the browser. |
| [FilterBar](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-filterbar--default) | A row of chips that shows only the rows of a table or the cards of a list with 1 value, and tells how many show. It can also search by name. |
| [MultiSelect](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-multi-select--default) | A form field for several choices in a small space: a button with a summary that opens a panel of check boxes. |
| [Option](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-option--default) | A radio button with its label: 1 choice of a group that the page draws. |
| [OptionGroup](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-option-group--default) | A question with a short list of answers in a form, where the user picks 1. |
| [Select](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-select--default) | A form field with 1 choice out of many, on the native select of the browser. |
| [Slider](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-slider--default) | A form field for a value on a scale, on the native range input of the browser, with the value next to the label. |
| [TagField](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-tagfield--default) | A form field where the user adds several short texts, also new ones, and removes each one with a press. |
| [TextArea](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-text-area--default) | A form field for a text of more than 1 line, on the native textarea of the browser. |

### Dialogs and menus

| Component | What it is for |
|---|---|
| [Dialog](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-dialog--default) | A question or a short form over the page, that the user must answer before the work goes on. |
| [Menu](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-menu--default) | A button that opens a short list of actions, for the actions that have no place of their own on the page. |
| [Popover](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-popover--default) | A button that opens a small panel with any content, while the page behind it stays in use. |
| [SearchDialog](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-searchdialog--default) | A search window over the page that a key shortcut or a button opens, with results in groups. |
| [Toast](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-toast--default) | A short message at the edge of the page that says an action is done, with a button to undo it. |
| [Tooltip](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-tooltip--default) | A short text hint for one control, on hover and on keyboard focus. |

### Navigation

| Component | What it is for |
|---|---|
| [AppNav](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-appnav--default) | The links between the pages of an app: a list in the side column or 1 line in a top bar, and a menu button on a phone. |
| [Breadcrumbs](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-breadcrumbs--default) | The path from the top of an app to the current page, where each level above the page is a link. |
| [PartMenu](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-partmenu--default) | A closed list of the sections of 1 part, for a screen with no column for the outline. |
| [PartEnd](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-partend--default) | The links at the end of a part of a text: the part before, the part after and the source. |
| [PartNav](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-partnav--default) | A numbered list of links to the parts of a long page, that marks the part in view. |
| [Toc](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-toc--default) | A list of links to the sections of 1 part of a document, that marks the section in view. |

### Page layouts

| Component | What it is for |
|---|---|
| [DocLayout](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/layouts-doclayout--default) | The layout of a document, a guide or a settings page: navigation on the left, the title and the text, and an optional outline on the right. |
| [Frame](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/layouts-frame--default) | The outer layout of an app screen: navigation on the left or at the top, the content in the middle, and an optional column on the right. |
| [Part](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/layouts-part--default) | A major unit of a long document, with a small label, a title and an opening sentence. |
| [Section](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/layouts-section--default) | A topic inside a Part of a document, with a title that a link can go to. |

### Content and text

| Component | What it is for |
|---|---|
| [Callout](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-callout--default) | A note, a tip or a warning in a text that the reader must not miss. |
| [Card](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-card--default) | A block that keeps the parts of one item together: a label, a title, a text, more content and its buttons. |
| [CardGrid](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-card-grid--default) | An even grid that puts independent cards next to each other, and lets the user move and remove them. |
| [Divider](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-divider--default) | A thin line between 2 topics of a text that have no heading between them. |
| [Figure](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-figure--default) | A picture, a drawing or a chart in a page, with a caption under it. |
| [Kbd](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-kbd--default) | The keys of a shortcut as small key signs, such as ⌘ K, next to the action that they start. |
| [Kicker](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-kicker--default) | A very short label above a heading that tells where the part sits, such as its number or its group. |
| [Lead](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-lead--default) | One larger sentence under a heading that tells the reader the point of the page or the part. |
| [List](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-list--default) | The items of a text: with bullets, with numbers, or with the box of a task. |
| [Markdown](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-markdown--default) | The full text of a Markdown file, drawn with the parts of the library: tables, code, callouts, tasks and footnotes. |
| [PageFoot](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-pagefoot--default) | The last row of a page, with the name of the site, the version and the date of its text, and a link to the top. |
| [PageTitle](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-pagetitle--default) | The large title of an app screen, with 1 opening sentence, on a soft ink background. |
| [Quote](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-quote--default) | The words of another text or another person, with a line at their start. |
| [VisuallyHidden](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-visuallyhidden--default) | Words that only a screen reader reads, for a meaning that the page shows in another way. |

### Tables and charts

| Component | What it is for |
|---|---|
| [BarChart](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-barchart--default) | A bar for each step or day, with a number on each bar and 1 marked bar: the peak, or the measured value against a target. |
| [BarList](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-barlist--default) | Named rows, each with a bar and its number, to compare several things or to see how much of each limit is used. |
| [BulletChart](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-bulletchart--default) | A row for each measure, with a bar for the value now and a dashed line for its own target. |
| [DataTable](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-datatable--default) | A table that a CSV text fills at build time, with a badge or an agent state for known cell texts, and rows that a FilterBar can filter. |
| [Legend](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-legend--default) | The names of the colours and lines of a chart that you draw yourself. |
| [LineChart](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-linechart--default) | A line for 1 value over time, with the number of today at its end. |
| [Pager](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-pager--default) | The controls under a long list that go to its previous, next or a numbered page, with the range on the screen. |
| [StatTiles](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-stattiles--default) | A row of 2 to 6 main numbers, each with a name and a short text that explains it. |
| [Table](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-table--default) | A short table whose cells you write in the page, with a caption and number columns. |

### Status and messages

| Component | What it is for |
|---|---|
| [Badge](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-badge--default) | A short word with a colour mark that tells the result of a row or an item: pass, fail, review, draft. |
| [EmptyState](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-emptystate--default) | A block that takes the place of an empty list or view: it tells why there is no data, and one button starts the next step. |
| [ErrorNote](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-errornote--default) | An error in the place where it happened: what went wrong, what the user can do, and an optional button to try again. |
| [ProgressBar](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-progressbar--default) | A bar that shows how much of a task is done, or how much of a long page the reader has read. |
| [StatusBar](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-statusbar--default) | A quiet row at the bottom of each screen of an app that tells what runs and which part has a fault. |

### Work with an agent

| Component | What it is for |
|---|---|
| [AgentAura](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-agentaura-control--button) | A line and a soft light around a control while an agent works on it. |
| [AgentLabel](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/agent-parts-agentlabel--default) | The name of an agent with the bot icon and the word Agent, to show which agent does the work. |
| [AgentLine](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/agent-parts-agentline--default) | A quiet line at the top of a card of an agent: the word Agent, the state in words and the run time. |
| [AgentState](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/agent-parts-agentstate--default) | The state of an agent in words with a colour mark: working, waiting for input, error or done. |
| [ChangePreview](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/agent-parts-changepreview--default) | A change that an agent plans, shown as a diff with Apply and Discard before anything happens. |
| [ChatBubble](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-chatbubble--default) | A message of the user in a chat, with a fill that shows which words are their own. |
| [Composer](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-composer--default) | The field under a chat where the user writes to an agent, sends the text and stops the agent. |
| [InlineDiff](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/agent-parts-inlinediff--default) | The changed parts of 1 file, where the user accepts or rejects each part and can undo each decision. |
| [ProgressLog](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/agent-parts-progresslog--default) | A list of the steps of an agent, where the user opens a step to see its tool call. |
| [ProvenanceBadge](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/agent-parts-provenancebadge--default) | A small mark that says which agent wrote the text under it, such as Written by agent-2. |
| [ReviewPanel](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/agent-parts-reviewpanel--default) | The review of 1 task of an agent: the changed files, the changes of the file in view, and a commit button. |
| [TaskCard](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/agent-parts-taskcard--default) | A card for 1 task of an agent: its state, age, branch and diff size, with a button that opens the review. |
| [ToolCallCard](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/agent-parts-toolcallcard--default) | One tool call of an agent with its state, its input and its output. |
| [WorkSummary](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/agent-parts-worksummary--default) | One line that sums up the work of an agent: run time, files read, files changed and commands. It opens the log. |

<!-- components:end -->

## Install

```bash
npm install @odere-pro/ui-components-kit-astro @odere-pro/ui-components-kit-css @odere-pro/ui-components-kit-icons @odere-pro/ui-components-kit-core
```

Your app installs each package that its files import:

- `css` holds the theme and the fonts. Each app needs it.
- `icons` holds the icons, for example for a Button with an icon.
- `core` holds the behaviour code that your own scripts call, for example to open a Toast.

## Use

Import the theme once, then each component from its own path:

```astro
---
import '@odere-pro/ui-components-kit-css/theme.css';
import Button from '@odere-pro/ui-components-kit-astro/Button.astro';
import Section from '@odere-pro/ui-components-kit-astro/Section.astro';
---

<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Example</title>
  </head>
  <body>
    <main>
      <Section id="start" title="Start">
        <Button label="Save" seal />
      </Section>
    </main>
  </body>
</html>
```

Each component imports its own style. The build stops with a message when the props of a component have a problem, such as an empty label.

## Markdown

The `Markdown` component draws the text of a Markdown file with the components of the library. To read the file, install 1 more package:

```bash
npm install @odere-pro/ui-components-kit-markdown
```

Then give its result to the component:

```astro
---
import '@odere-pro/ui-components-kit-css/theme.css';
import { parseMarkdown } from '@odere-pro/ui-components-kit-markdown';
import DocLayout from '@odere-pro/ui-components-kit-astro/DocLayout.astro';
import Markdown from '@odere-pro/ui-components-kit-astro/Markdown.astro';
import Toc from '@odere-pro/ui-components-kit-astro/Toc.astro';
import text from '../../docs/guide.md?raw';

const tree = parseMarkdown(text, { resolve: (address) => address.replace(/\.md\b/, '') });
const texts = {
  copy: { label: 'Copy', done: 'Copied', error: 'Select the text', errorLabel: 'Error' },
  externalHint: '(opens in a new tab)',
  table: 'Table',
  footnotes: 'Footnotes',
  footnote: 'Footnote',
  back: 'Back to the text',
  done: 'Done:',
  open: 'Open:',
  added: 'Added',
  removed: 'Removed',
};
---

<DocLayout title={tree.title} leftLabel="Guides" rightLabel="On this page">
  {tree.sections.length > 0 && <Toc slot="right" part="1" label="On this page" items={tree.sections} />}
  <Markdown tree={tree} texts={texts} part="1" omitTitle />
</DocLayout>
```

With no Toc, give the text itself: `<Markdown text={text} texts={texts} />`. The [spec](https://github.com/odere-pro/ui-components-kit/blob/main/specs/Markdown.md) lists each prop. The component writes no HTML of the text, so it is safe with a file that you did not write.

## Use it with an agent

The package holds the facts of its components for a coding agent, in `node_modules/@odere-pro/ui-components-kit-astro/dist/facts/`. Start with `index.md`. It lists each component with its use, then each pattern and the theme. The facts always fit the installed version.

The Claude Code plugin `astro-kit` reads them for you:

```bash
claude plugin marketplace add odere-pro/ui-components-marketplace
claude plugin install astro-kit@ui-components-marketplace --scope project
```

## Page changes

The components work with the Astro `ClientRouter`, after a page change and after Back. Your page needs no code for it.
