import type { MarkdownProps } from '@odere-pro/ui-components-kit-core';

export const texts: MarkdownProps['texts'] = {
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

export const block = (lines: readonly string[], language = 'svelte'): string =>
  [`\`\`\`${language}`, ...lines, '```'].join('\n');

const script = (names: readonly string[], ...data: readonly string[]): string[] => [
  '<script lang="ts">',
  "  import '@odere-pro/ui-components-kit-css/theme.css';",
  ...names.map(
    (name) => `  import ${name} from '@odere-pro/ui-components-kit-svelte/${name}.svelte';`,
  ),
  ...(data.length === 0 ? [] : ['', ...data.map((line) => `  ${line}`)]),
  '</script>',
  '',
];

export const appCode = block([
  ...script(
    ['AppNav', 'Frame', 'PageTitle'],
    'const pages = [',
    "  { label: 'Runs', href: '/runs', icon: 'play', current: true },",
    "  { label: 'Docs', href: '/docs', icon: 'document' },",
    '];',
  ),
  '<Frame leftLabel="Navigation">',
  '  {#snippet left()}',
  '    <AppNav label="Pages" menuLabel="List of pages" items={pages} />',
  '  {/snippet}',
  '  {#snippet header()}',
  '    <PageTitle title="Agent runs" />',
  '  {/snippet}',
  '  <p>Your content.</p>',
  '</Frame>',
]);

export const documentCode = block([
  ...script(
    ['AppNav', 'DocLayout', 'Section', 'Toc'],
    'const pages = [',
    "  { label: 'Runs', href: '/runs', icon: 'play' },",
    "  { label: 'Docs', href: '/docs', icon: 'document', current: true },",
    '];',
    'const sections = [',
    "  { id: 'write', label: 'Write the task' },",
    "  { id: 'watch', label: 'Watch the run' },",
    '];',
  ),
  '<DocLayout title="Run your first agent" leftLabel="Navigation" rightLabel="On this page">',
  '  {#snippet left()}',
  '    <AppNav label="Pages" menuLabel="List of pages" items={pages} />',
  '  {/snippet}',
  '  {#snippet right()}',
  '    <Toc part="1" label="On this page" items={sections} />',
  '  {/snippet}',
  '  <Section id="write" title="Write the task">',
  '    <p>Say what must be true at the end.</p>',
  '  </Section>',
  '  <Section id="watch" title="Watch the run">',
  '    <p>The log shows each step.</p>',
  '  </Section>',
  '</DocLayout>',
]);

export const partCode = block([
  ...script(['Part', 'Section']),
  '<Part',
  '  id="start"',
  '  number="1"',
  '  kicker=""',
  '  title="Start a run"',
  '  lead="Write 1 task, then watch the agent."',
  '  showNumber',
  '  level={2}',
  '>',
  '  <Section',
  '    id="write"',
  '    number="1.1"',
  '    title="Write the task"',
  '    linkLabel="Link to Write the task"',
  '    level={3}',
  '  >',
  '    <p>Say what must be true at the end.</p>',
  '  </Section>',
  '</Part>',
]);
