# @odere-pro/ui-components-kit-astro

The Astro components of [ui-components-kit](https://github.com/odere-pro/ui-components-kit): controls, tables, charts, page layouts and parts for work with an agent. The package needs Astro 7.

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
