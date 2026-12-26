import { expect, test } from 'vitest';
import { changedExample, snippetOf } from './snippet.ts';
import type { Library } from './types.ts';
import { valueText } from './values.ts';

const add16 = '<svg viewBox="0 0 16 16"></svg>';
const Badge = { moduleId: '/src/components/Badge/Badge.astro' };
const Text = { moduleId: '/src/test/StoryText.astro' };
const textFile = { name: 'StoryText.astro', code: '<p>Text</p>\n' };
const parts = [
  { part: Badge, name: 'Badge', files: [] },
  { part: Text, name: 'StoryText', files: [textFile] },
];
const base = { name: 'Card', parts, icons: { add16 } };

const codeOf = (library: Library, args: Record<string, unknown>): string =>
  snippetOf({ ...base, library, args })[0]?.code ?? '';

test('a use without slots is 1 import and 1 tag, in the syntax of the library', () => {
  const args = { title: 'Orders', compact: true, count: 3, note: undefined };
  expect(codeOf('astro', args)).toBe(
    `---
import Card from '@odere-pro/ui-components-kit-astro/Card.astro';
---

<Card title="Orders" compact count={3} />
`,
  );
  expect(codeOf('svelte', args)).toBe(
    `<script lang="ts">
  import Card from '@odere-pro/ui-components-kit-svelte/Card.svelte';
</script>

<Card title="Orders" compact count={3} />
`,
  );
});

test('a slot becomes a Fragment in Astro and a snippet in Svelte, with each import it needs', () => {
  const args = {
    slots: {
      default: { component: Badge, props: { label: 'New' } },
      icon: { component: Text, props: { svg: add16 } },
    },
  };
  const astro = codeOf('astro', args);
  expect(astro).toContain("import { add16 } from '@odere-pro/ui-components-kit-icons';");
  expect(astro).toContain("import Badge from '@odere-pro/ui-components-kit-astro/Badge.astro';");
  expect(astro).toContain('  <Badge label="New" />');
  expect(astro).toContain(
    '<Fragment slot="icon">\n    <Fragment set:html={add16} />\n  </Fragment>',
  );
  const svelte = codeOf('svelte', args);
  expect(svelte).toContain('{#snippet icon()}\n    {@html add16}\n  {/snippet}');
});

test('a part that is not in the library comes with its file', () => {
  const files = snippetOf({
    ...base,
    library: 'astro',
    args: { slots: { default: { component: Text, props: {} } } },
  });
  expect(files.map(({ name }) => name)).toEqual(['CardExample.astro', 'StoryText.astro']);
  expect(files[0]?.code).toContain("import StoryText from './StoryText.astro';");
});

test('React gives a slot as a prop, HTML as JSX children, an event and the Icon part', () => {
  const args = {
    title: 'Orders',
    onClose: () => undefined,
    slots: {
      default: '<p class="lead">Late {now}</p>',
      icon: { component: Text, props: { svg: add16 } },
      footer: '<label for="q">Note</label>',
    },
  };
  expect(snippetOf({ ...base, library: 'react', args })).toEqual([
    {
      name: 'CardExample.tsx',
      code: `import { add16 } from '@odere-pro/ui-components-kit-icons';
import Card from '@odere-pro/ui-components-kit-react/Card';
import Icon from '@odere-pro/ui-components-kit-react/Icon';

export default function CardExample() {
  return (
    <Card
      title="Orders"
      onClose={(event) => console.log(event)}
      icon={<Icon svg={add16} />}
      footer={
        <>
          <label htmlFor="q">Note</label>
        </>
      }
    >
      <p className="lead">Late {'{'}now{'}'}</p>
    </Card>
  );
}
`,
    },
  ]);
});

test('a React slot prop holds a part alone with no fragment, and a list in a fragment', () => {
  const badge = { component: Badge, props: { label: 'New' } };
  expect(codeOf('react', { slots: { aside: badge } })).toContain(
    'return <Card aside={<Badge label="New" />} />;',
  );
  expect(codeOf('react', { slots: { aside: [badge, badge] } })).toContain(
    '<>\n          <Badge label="New" />\n          <Badge label="New" />\n        </>',
  );
});

test('a React part that is not in the library is imported with no file ending', () => {
  const file = { name: 'StoryText.tsx', code: 'export default null;\n' };
  const files = snippetOf({
    ...base,
    parts: [{ part: Text, name: 'StoryText', files: [file] }],
    library: 'react',
    args: { slots: { default: { component: Text, props: {} } } },
  });
  expect(files.map(({ name }) => name)).toEqual(['CardExample.tsx', 'StoryText.tsx']);
  expect(files[0]?.code).toContain("import StoryText from './StoryText';");
});

test('a part that no import names stops the snippet', () => {
  const args = { slots: { default: { component: { moduleId: 'other' } } } };
  expect(() => codeOf('astro', args)).toThrow('Card: a slot holds a part that no import names');
});

test('text with a brace, a quote or a line end stays the same text', () => {
  expect(codeOf('astro', { title: 'Say "hi" & {go}' })).toContain(`title={'Say "hi" & {go}'}`);
  expect(codeOf('astro', { slots: { default: 'a {b}' } })).toContain("  a {'{'}b{'}'}");
  for (const text of ["it's", 'say "hi"', `both ' and "`, 'two\nlines', 'back\\slash'])
    expect(new Function(`return ${valueText(text)}`)()).toBe(text);
});

test('a long value prints on more lines and stays the same value', () => {
  const rows = Array.from({ length: 4 }, (_, id) => ({ id, name: `Order ${id}`, 'data-x': [] }));
  const text = valueText(rows);
  expect(text.split('\n').length).toBeGreaterThan(4);
  expect(new Function(`return ${text}`)()).toEqual(rows);
});

const example = `---
import Card from './Card.astro';
---

<Card
  title="Orders"
  rows={[{ text: 'a > b' }]}
  {...Astro.props}
>
  <p>Text</p>
</Card>
`;

test('an example with no change is the file itself', () => {
  expect(changedExample(example, 'Card', { title: 'Orders' }, { title: 'Orders' })).toBe(example);
});

test('a change in the controls goes to the first tag, and the rest of the file stays', () => {
  const now = changedExample(
    example,
    'Card',
    { title: 'Orders', compact: false },
    { title: 'Late orders', compact: true },
  );
  expect(now).toContain('title="Late orders"');
  expect(now).toContain('compact');
  expect(now).toContain("rows={[{ text: 'a > b' }]}");
  expect(now).toContain('  <p>Text</p>\n</Card>');
  const off = changedExample(example, 'Card', { title: 'Orders' }, {});
  expect(off).not.toContain('title=');
});
