# @odere-pro/ui-components-kit-svelte

The Svelte components of [ui-components-kit](https://github.com/odere-pro/ui-components-kit): controls, tables, charts, page layouts and parts for work with an agent. The package needs Svelte 5.57 or newer, and it works in SvelteKit.

## Install

```bash
npm install @odere-pro/ui-components-kit-svelte @odere-pro/ui-components-kit-css @odere-pro/ui-components-kit-icons @odere-pro/ui-components-kit-core
```

Your app installs each package that its files import:

- `css` holds the theme and the fonts. Each app needs it.
- `icons` holds the icons, for example for a Button with an icon.
- `core` holds the behaviour code that your own scripts call, for example to open a Toast.

## Use

Import the theme once, for example in `src/routes/+layout.svelte`, then each component from its own path:

```svelte
<script>
  import '@odere-pro/ui-components-kit-css/theme.css';
  import Button from '@odere-pro/ui-components-kit-svelte/Button.svelte';
  import Section from '@odere-pro/ui-components-kit-svelte/Section.svelte';
</script>

<main>
  <Section id="start" title="Start">
    <Button label="Save" seal onclick={() => save()} />
  </Section>
</main>
```

Each component imports its own style. A component throws an error with a message when its props have a problem, such as an empty label. The props are the same as in `@odere-pro/ui-components-kit-astro`. A slot of the Astro component is a snippet here, and the default slot is `children`.

## Events and attachments

A component sends its own events, such as `confirm` of the Dialog and `choose` of the Menu. Listen with a prop that starts with `on`. The types give the detail of each event:

```svelte
<Dialog
  id="remove"
  title="Remove the report?"
  confirmLabel="Remove"
  cancelLabel="Keep"
  onconfirm={remove}
/>
```

Call `event.preventDefault()` to keep the component as it is, for example until your server answers. An attachment on a component, `{@attach ...}`, gets its root element.

## Markdown

The `Markdown` component draws the text of a Markdown file with the components of the library. To read the file, install 1 more package:

```bash
npm install @odere-pro/ui-components-kit-markdown
```

Then give its result to the component:

```svelte
<script>
  import '@odere-pro/ui-components-kit-css/theme.css';
  import { parseMarkdown } from '@odere-pro/ui-components-kit-markdown';
  import DocLayout from '@odere-pro/ui-components-kit-svelte/DocLayout.svelte';
  import Markdown from '@odere-pro/ui-components-kit-svelte/Markdown.svelte';
  import Toc from '@odere-pro/ui-components-kit-svelte/Toc.svelte';
  import text from '../docs/guide.md?raw';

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
</script>

<DocLayout title={tree.title} leftLabel="Guides" rightLabel="On this page">
  {#snippet right()}<Toc part="1" label="On this page" items={tree.sections} />{/snippet}
  <Markdown {tree} {texts} part="1" omitTitle />
</DocLayout>
```

If the text has no sections, leave out the snippet `right`. With no Toc, give the text itself: `<Markdown {text} {texts} />`. The component writes no HTML of the text, so it is safe with a file that you did not write.

## Use it with an agent

The package holds the facts of its components for a coding agent, in `node_modules/@odere-pro/ui-components-kit-svelte/dist/facts/`. Start with `index.md`. It lists each component with its use, then each pattern and the theme. The facts always fit the installed version.

The Claude Code plugin `svelte-kit` reads them for you:

```bash
claude plugin marketplace add odere-pro/ui-components-marketplace
claude plugin install svelte-kit@ui-components-marketplace --scope project
```

## Page changes

The components work with the page changes of SvelteKit, also when a part stays in a layout. Your page needs no code for it.
