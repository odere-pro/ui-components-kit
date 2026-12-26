import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, beforeEach, expect, test } from 'vitest';
import { filesFrom } from './files.ts';
import { codeOf, exampleArgs, withStoryProps } from './plugin.ts';
import { installLine, needsOf } from './setup.ts';
import { folderOf, writeFilesCommand } from './write-files.ts';

let root = '';

const write = (path: string, text: string): string => {
  const file = join(root, path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, text);
  return file;
};

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'story-code-'));
});
afterEach(() => rmSync(root, { recursive: true }));

const storyOf = (name: string, path: string): string =>
  `import ${name} from '${path}';\n\nexport default { title: '${name}', component: ${name} };\n`;

test('a page gives each file it needs, in 1 folder, with library parts from the package', () => {
  write('src/components/Card/Card.astro', '<div />');
  write('src/data.ts', 'export const rows = [];\n');
  write(
    'src/compositions/data.ts',
    "export { rows } from '../data';\n".replace("'../data'", "'../data.ts'"),
  );
  const page = write(
    'src/compositions/Page.astro',
    `---
import Card from '../components/Card/Card.astro';
import { rows } from './data.ts';
import './page.css';
const text = "import { a } from './not-a-file';";
---
`,
  );
  write('src/compositions/page.css', 'p {}\n');
  const files = filesFrom(page, 'astro');
  expect(files.map(({ name }) => name)).toEqual([
    'Page.astro',
    'data.ts',
    'page.css',
    'src-data.ts',
  ]);
  expect(files[0]?.code).toContain("from '@odere-pro/ui-components-kit-astro/Card.astro'");
  expect(files[1]?.code).toBe("export { rows } from './src-data.ts';\n");
});

test('a missing file stops the build and names the file', () => {
  const page = write('src/Page.svelte', "<script>\n  import './gone.css';\n</script>\n");
  expect(() => filesFrom(page, 'svelte')).toThrow('gone.css');
});

test('a story file says if it shows a component, an example or a page', () => {
  write('src/components/Card/Card.svelte', '<div />');
  write('src/components/Card/example/Card.svelte', '<p>Card</p>');
  write('src/screens/Home.svelte', '<main></main>');
  const kinds = [
    write('src/components/Card/Card.stories.ts', storyOf('Card', './Card.svelte')),
    write('src/components/Card/example/CardExample.stories.ts', storyOf('X', './Card.svelte')),
    write('src/screens/Home.stories.ts', storyOf('Home', './Home.svelte')),
  ].map((file) => codeOf(file, 'svelte'));
  expect(kinds.map(({ kind }) => kind)).toEqual(['component', 'example', 'page']);
  expect(kinds[1]?.files[0]?.name).toBe('CardExample.svelte');
});

test('the controls of an example start with the values that its tag has', () => {
  const source = `<Card title="Orders" compact rows={[{ id: 1 }]} onchange={() => 1} sum={total} />`;
  expect(exampleArgs(source, 'Card')).toEqual({
    title: 'Orders',
    compact: true,
    rows: [{ id: 1 }],
  });
});

test('a React example also gives the constants of its file, but no function', () => {
  const source = [
    'const rows: Row[] = [',
    "  { id: 'a', label: 'Orders' },",
    '];',
    'const ids = rows.map(({ id }) => id);',
    'const run = (event: Event) => event.type;',
    'const actions = [{ run: () => 1 }];',
    'export default () => <Card rows={rows} ids={ids} run={run} actions={actions} open={open} />;',
  ].join('\n');
  expect(exampleArgs(source, 'Card', 'react')).toEqual({
    rows: [{ id: 'a', label: 'Orders' }],
    ids: ['a'],
  });
  expect(exampleArgs(source, 'Card', 'svelte')).toEqual({});
});

test('the story of an example takes the values of the controls, and other tags do not', () => {
  const astro = withStoryProps('<Button label="Open" />\n<Card title="A" />', 'Card', 'astro');
  expect(astro).toBe('<Button label="Open" />\n<Card title="A" {...Astro.props} />');
  const svelte = withStoryProps('<script>\n</script>\n<Card />', 'Card', 'svelte');
  expect(svelte).toContain('const storyProps = $props();\n</script>');
  expect(() => withStoryProps('<p />', 'Card', 'astro')).toThrow('does not use Card');
});

test('the install line and the needs come from the imports of the code', () => {
  const code = `import { marked } from '@odere-pro/ui-components-kit-markdown';
import Button from '@odere-pro/ui-components-kit-astro/Button.astro';
import Card from '@odere-pro/ui-components-kit-astro/Card.astro';`;
  const files = [{ name: 'CardExample.astro', code }];
  expect(installLine('astro', files)).toBe(
    `npm install ${['astro', 'css', 'icons', 'core', 'markdown']
      .map((name) => `@odere-pro/ui-components-kit-${name}`)
      .join(' ')}`,
  );
  expect(needsOf('Card', files)).toEqual(['Button. The code imports it.']);
  expect(needsOf('Card', [])).toEqual(['No other component.']);
});

test('1 command writes each file with the same text', async () => {
  const { execFileSync } = await import('node:child_process');
  const { readFileSync } = await import('node:fs');
  const files = [
    { name: 'A.astro', code: "<p>$HOME `date` 'x'</p>\n" },
    { name: 'b.css', code: 'p { content: "\\201C"; }\n' },
  ];
  expect(folderOf('EditInADialog')).toBe('src/edit-in-a-dialog');
  execFileSync('sh', ['-c', writeFilesCommand('src/card', files)], { cwd: root });
  for (const { name, code } of files)
    expect(readFileSync(join(root, 'src/card', name), 'utf8')).toBe(code);
});

test('the React code imports library parts with no file ending, and local files by name', () => {
  write('src/components/Card/Card.tsx', 'export default null;\n');
  write('src/Icon.tsx', 'export default null;\n');
  write('src/compositions/data.ts', 'export const rows = [];\n');
  write('src/compositions/page.css', 'p {}\n');
  const page = write(
    'src/compositions/Page.tsx',
    `import Card from '../components/Card/Card.tsx';
import Icon from '../Icon.tsx';
import { rows } from './data.ts';
import './page.css';
`,
  );
  const files = filesFrom(page, 'react');
  expect(files.map(({ name }) => name)).toEqual(['Page.tsx', 'data.ts', 'page.css']);
  expect(files[0]?.code).toBe(
    `import Card from '@odere-pro/ui-components-kit-react/Card';
import Icon from '@odere-pro/ui-components-kit-react/Icon';
import { rows } from './data';
import './page.css';
`,
  );
});

test('a React example takes the values of the controls as the props of its function', () => {
  const source = 'export default function CardExample() {\n  return <Card title="A" />;\n}\n';
  expect(withStoryProps(source, 'Card', 'react')).toBe(
    'export default function CardExample(storyProps: Record<string, unknown>) {\n' +
      '  return <Card title="A" {...storyProps} />;\n}\n',
  );
});

test('a React example story shows the example under its own file name', () => {
  write('src/components/Card/Card.tsx', 'export default null;\n');
  write('src/components/Card/example/Card.tsx', 'export default null;\n');
  const story = write(
    'src/components/Card/example/CardExample.stories.ts',
    storyOf('X', './Card.tsx'),
  );
  const code = codeOf(story, 'react');
  expect(code.kind).toBe('example');
  expect(code.files.map(({ name }) => name)).toEqual(['CardExample.tsx']);
});

test('the React setup lines name the React package, and Icon is not a needed component', () => {
  const code = `import Button from '@odere-pro/ui-components-kit-react/Button';
import Icon from '@odere-pro/ui-components-kit-react/Icon';`;
  const files = [{ name: 'CardExample.tsx', code }];
  expect(installLine('react', files)).toBe(
    `npm install ${['react', 'css', 'icons', 'core']
      .map((name) => `@odere-pro/ui-components-kit-${name}`)
      .join(' ')}`,
  );
  expect(needsOf('Card', files)).toEqual(['Button. The code imports it.']);
});
