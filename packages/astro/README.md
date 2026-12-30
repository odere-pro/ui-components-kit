# @odere-pro/ui-components-kit-astro

The Astro components of [ui-components-kit](https://github.com/odere-pro/ui-components-kit): controls, tables, charts, page layouts and parts for work with an agent. The package needs Astro 7.

## Components

<!-- components:start -->

The package has 80 components. [See each one in the Storybook](https://odere-pro.github.io/ui-components-kit/astro/), with its variants and states. Select a name to open that component.

### Actions

| Component | What it is for |
|---|---|
| [Button](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-button--default) | A control that starts an action on the page, such as save, delete, run or open a Dialog. To go to another page, use a Link. |
| [ButtonGroup](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-button-group--default) | A named row of Buttons that belong together. It holds the 2 to 5 actions of 1 item, or Buttons that stay on or off and act at once. |
| [CopyButton](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-copybutton--default) | A button in the corner of a code block that copies the full block and tells the user the result. For a short command in a sentence, use an InlineCommand. |
| [Disclosure](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-disclosure--default) | A short label that shows and hides 1 block of more detail in its place in the page. The text under it moves down, and nothing lies over the page. |
| [InlineCommand](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-inlinecommand--default) | A short command of 1 line in a sentence, that the user copies with 1 press on it. For a code block, use a CopyButton. |
| [Link](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-link--default) | A text that takes the user to another page, another site or another place on the page. For an action, use a Button. |
| [ModeSwitch](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-modeswitch--default) | A button with a sun or a moon that changes the full page between the dark mode and the light mode. It keeps the choice for the next visit. For another setting, use a Checkbox or a Button. |
| [Tabs](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-tabs--default) | A row of names that shows 1 of several views in the same place, or that links to sister pages. For fewer rows of 1 table, use a FilterBar. |

### Forms

| Component | What it is for |
|---|---|
| [Autocomplete](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-autocomplete--default) | A text field that suggests options while the user types, for 1 value of a list that is too long to read. A text that is not in the list can be permitted. |
| [Checkbox](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-checkbox--default) | A box that turns 1 option of a form on or off. The form sends it later, and nothing changes at the press. |
| [CheckboxGroup](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-checkbox-group--default) | A question of a form with a short list of answers that are all in view, where the user picks as many as needed. A MultiSelect asks the same in less space. |
| [ErrorSummary](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-error-summary--default) | All errors of a form in 1 block at its top, with a link to each field. Each field still shows its own error. |
| [Field](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-field--default) | A form field for 1 short value that the user types: a text, a number, a day or a time. It has a label, a help text and an error message. |
| [FileField](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-file-field--default) | A form field where the user chooses 1 or more files to send with the form. For a file in a message to an agent, use a Composer. |
| [FilterBar](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-filterbar--default) | A row of chips above a table or a list of cards. A press shows only the rows of 1 value, and a text tells how many show. A search by name can join it. |
| [MultiSelect](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-multi-select--default) | A form field for several choices of a fixed list in a small space. A button shows a summary and opens a panel of check boxes. |
| [Option](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-option--default) | 1 radio button with its label, for a group that the page draws itself. For a plain list of answers, use an OptionGroup. |
| [OptionGroup](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-option-group--default) | A question of a form with 2 to 6 answers that are all in view, where the user picks 1. A Select asks the same in less space. |
| [Select](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-select--default) | A form field for 1 choice of a longer list in a small space, on the native select of the browser. An OptionGroup shows all answers at the same time. |
| [Slider](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-slider--default) | A form field for a value on a scale, where the exact number is not important. The value shows next to the label. For an exact number, use a Field. |
| [TagField](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-tagfield--default) | A form field where the user adds several short texts, also new ones, and removes each one with a press. In a MultiSelect, the list is fixed. |
| [TextArea](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-text-area--default) | A form field for a text of more than 1 line, such as a reason or a comment. For a message to an agent, use a Composer. |

### Dialogs and menus

| Component | What it is for |
|---|---|
| [Dialog](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-dialog--default) | A question or a form of 1 or 2 values on top of the page, that the user must answer before the work goes on. The page behind it is not in use. |
| [Menu](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-menu--default) | A button that opens a short list of actions for 1 item, such as copy, pin and delete. A Popover opens a panel with any other content. |
| [Popover](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-popover--default) | A button that opens a small panel with any content, such as a short form, while the page behind it stays in use. For a list of actions, use a Menu. |
| [SearchDialog](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-searchdialog--default) | A window on top of the page where the user finds a page, a record or an action of the full app by its name. A shortcut or a button opens it. |
| [Toast](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-toast--default) | A short message at the edge of the page after an action of the user, such as Link copied. It can have a button to undo the action. It is not for an error. |
| [Tooltip](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-tooltip--default) | A text hint of 1 short sentence for 1 control, on hover and on keyboard focus. A finger cannot open it, so it holds nothing that the user must read. |

### Navigation

| Component | What it is for |
|---|---|
| [AppNav](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-appnav--default) | The main links between the pages of an app, in a side column or in 1 line of a top bar. On a phone, a button opens them. It marks the page that is open. |
| [Breadcrumbs](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-breadcrumbs--default) | The path from the top of an app to the open page, where each level above the page is a link. It shows the place of a deep page, not all pages of the app. |
| [PartEnd](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-partend--default) | The links at the end of a part of a text: the part before, the part after and the source. A PartNav lists all parts. |
| [PartMenu](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-partmenu--default) | A closed list of the sections of 1 part, at the start of the part. It shows only on a screen that has no column for the Toc. |
| [PartNav](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-partnav--default) | A numbered list of links to all parts of a long page, that marks the part in view. A Toc lists the sections in 1 part. |
| [Toc](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-toc--default) | A list of links to the sections of 1 part of a text, that marks the section in view. A PartNav lists the parts of the full page. |

### Page layouts

| Component | What it is for |
|---|---|
| [DocLayout](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/layouts-doclayout--default) | The full page of a document, a guide or settings. It has navigation on the left, the title, the text and an optional outline on the right. For an app screen, use a Frame. |
| [Frame](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/layouts-frame--default) | The outer columns of an app screen. The navigation is at the side or at the top, the content is in the middle, and a right column is optional. For a document, use a DocLayout. |
| [Part](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/layouts-part--default) | 1 of the major units of a long document, with a small label, a title and an opening sentence. It is the upper level, and a Section is the level in it. |
| [Section](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/layouts-section--default) | 1 topic inside a Part of a document, with a title that a link can go to. It is the lower level, and a Part is the level above it. |

### Content and text

| Component | What it is for |
|---|---|
| [Callout](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-callout--default) | A note, a tip or a warning in a text that the reader must not miss, with an icon and a word. It is a part of the text, not the answer to an action. |
| [Card](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-card--default) | A block for 1 item of a page, with a title, a text, more content and its buttons. Use it when no other component fits the item. |
| [CardGrid](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-card-grid--default) | An even grid of independent cards next to each other, such as the charts and lists of an overview. The user can move and remove a card when the page permits it. |
| [Divider](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-divider--default) | A thin line between 2 topics of a text that have no heading between them. If the new topic has a name, use a Section. |
| [Figure](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-figure--default) | A picture, a drawing or a chart with a caption under it. A diagram with small text can open in a window of the full screen. |
| [Kbd](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-kbd--default) | The keys of a shortcut as small key signs, such as ⌘ K. It is a text that tells which keys to press, and a press on it does nothing. |
| [Kicker](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-kicker--default) | A very short label above a heading that you build yourself. It tells where the part sits, such as Part 1. A Lead tells the point, under the heading. |
| [Lead](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-lead--default) | 1 larger sentence under a heading that you build yourself. It tells the point of the page or the part. A Kicker is the label above the heading. |
| [List](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-list--default) | The items of a text: short facts with bullets, steps with numbers, or tasks that show if they are done. The user cannot change an item. |
| [Markdown](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-markdown--default) | The full text of a Markdown file, drawn with the parts of this library: headings, lists, tables, code, notes and pictures. It writes no HTML of the text. |
| [PageFoot](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-pagefoot--default) | The last row of a document page. It has the name of the site, the version and the date of the text, and a link to the top. A StatusBar tells how an app is now. |
| [PageTitle](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-pagetitle--default) | The large title of an app screen with 1 opening sentence, on a soft ink background. A page has 1. A DocLayout writes its own title. |
| [Quote](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-quote--default) | The words of another text or another person, with a line at their start. A Callout holds a note of the writer. |
| [VisuallyHidden](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-visuallyhidden--default) | Words that only a screen reader reads, for a meaning that the page shows with an icon, a sign or a place. A Tooltip shows its words to each user. |

### Tables and charts

| Component | What it is for |
|---|---|
| [BarChart](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-barchart--default) | A bar for each step or day in its order, with a number on each bar. 1 bar is marked: the peak, or the measured value against a target. No bar is a link. |
| [BarList](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-barlist--default) | Named rows, each with a bar and its number, to find the largest thing or the one that is near its limit. A row can be a link to its thing. |
| [BulletChart](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-bulletchart--default) | A row for each measure, with a bar for the value now and a dashed line for its own target. The rows can have different units. |
| [DataTable](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-datatable--default) | A table that a CSV text fills at build time, for the many rows of a data file. It draws known cell texts as a Badge, and a FilterBar can filter it. |
| [Legend](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-legend--default) | The names of the colours and lines of a chart that you draw yourself. The charts of this library need no Legend from you. |
| [LineChart](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-linechart--default) | A line for 1 value over time, with the last value marked and its number at the end. It shows if the value goes up or down. |
| [Pager](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-pager--default) | The controls under a long list of rows: the previous page, the next page, the page numbers and the range in view. For the parts of a text, use a PartEnd. |
| [StatTiles](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-stattiles--default) | A row of 2 to 6 main numbers, each with a name and a short text that explains it. The reader sees them first, and there are no bars. |
| [Table](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-table--default) | A short table whose cells you write in the page. A cell can hold a Link, a Button or a Menu. For the rows of a data file, use a DataTable. |

### Status and messages

| Component | What it is for |
|---|---|
| [Badge](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-badge--default) | 1 or 2 words with a colour mark that tell the result of a row or an item, such as Pass, Fail or Draft. It is a text, not a control. |
| [EmptyState](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-emptystate--default) | A block in the place of a list or a view that has no data. It tells why, and 1 button starts the next step. If the data did not load, use an ErrorNote. |
| [ErrorNote](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-errornote--default) | An error at the place where it happened: what went wrong, what the user can do, and an optional button to try again. It stays until the problem is solved. |
| [ProgressBar](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-progressbar--default) | A bar that shows how much of 1 task is done, or that a task with no known end runs. It can also show how much of a long page the reader has read. |
| [StatusBar](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-statusbar--default) | A quiet row at the bottom of each screen of an app that tells what runs and which part has a fault. Its facts are true on each page, not only for 1 item. |

### Work with an agent

| Component | What it is for |
|---|---|
| [AgentAura](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-agentaura-control--button) | A line and a soft light around 1 control, such as a Field or a Button, while an agent works on it. An AgentState tells the state of the agent in words. |
| [AgentLabel](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/agent-parts-agentlabel--default) | The name of an agent with the bot icon and the word Agent. It tells which agent did the work, and it tells no state. |
| [AgentLine](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/agent-parts-agentline--default) | A quiet line above the title of a card: the word Agent, the state in words and the run time. An AgentState is stronger, for a row where the state is the main fact. |
| [AgentState](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/agent-parts-agentstate--default) | The state of an agent in words with a colour mark: working, waiting for input, error or done. It tells what 1 agent does now, not the steps before it. |
| [ChangePreview](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/agent-parts-changepreview--default) | 1 change that an agent plans, shown as a diff with Apply and Discard. Nothing happens before the user decides, and the decision is for the full change. |
| [ChatBubble](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-chatbubble--default) | 1 message that the user wrote in a chat with an agent, with a fill that shows the words as their own. A text of the agent has a ProvenanceBadge. |
| [Composer](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/components-composer--default) | The field under a chat where the user writes to an agent, sends the text and stops the agent. For a long text in a form, use a TextArea. |
| [InlineDiff](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/agent-parts-inlinediff--default) | The changed lines of 1 file, where the user accepts or rejects each part and can undo each decision. A ChangePreview has 1 decision for the full change. |
| [ProgressLog](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/agent-parts-progresslog--default) | The steps of an agent in a list, where the user opens a step to see its tool call. A WorkSummary is the 1 line with the totals that opens it. |
| [ProvenanceBadge](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/agent-parts-provenancebadge--default) | A small mark above a text that says which agent wrote it, such as Written by agent-2. An AgentLabel names the agent of a log or a review. |
| [ReviewPanel](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/agent-parts-reviewpanel--default) | The review of 1 task of an agent before a commit: its changed files, the changes of the file in view, and a commit button. It holds an InlineDiff. |
| [TaskCard](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/agent-parts-taskcard--default) | A card for 1 task of an agent with its state, age, branch and diff size. Its button opens the review, and the card is not the review. |
| [ToolCallCard](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/agent-parts-toolcallcard--default) | What 1 tool of an agent got and what it gave back, with the state of the call. A step of a ProgressLog opens to show it. |
| [WorkSummary](https://odere-pro.github.io/ui-components-kit/astro/?path=/story/agent-parts-worksummary--default) | 1 line with the totals of the work of an agent: run time, files read, files changed and commands. A press on it opens the ProgressLog. |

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
