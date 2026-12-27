import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const manifest = (library) =>
  JSON.parse(readFileSync(new URL(`../packages/${library}/package.json`, import.meta.url), 'utf8'));
const { scripts, files } = manifest('react');

const rulesOf = async (filePath, code) => {
  const { ESLint } = await import('eslint');
  const [result] = await new ESLint({ cwd: ROOT }).lintText(code, { filePath });
  return result.messages.map((message) => message.ruleId);
};

const importing = (path) => `import { x } from '${path}';\n\nexport const V = () => <p>{x}</p>;\n`;

test('the layer rule holds in a .tsx file of React', async () => {
  const inReact = (path) => rulesOf('packages/react/src/V.tsx', importing(path));
  assert.deepEqual(await inReact('../../core/src/index.ts'), []);
  assert.deepEqual(await inReact('../../astro/src/index.ts'), ['boundaries/dependencies']);
  assert.deepEqual(await inReact('../../svelte/src/index.ts'), ['boundaries/dependencies']);
  assert.deepEqual(
    await rulesOf('packages/tokens/src/V.tsx', importing('../../css/src/index.ts')),
    ['boundaries/dependencies'],
  );
});

test('ESLint finds a value that a .tsx file does not use', async () => {
  assert.deepEqual(
    await rulesOf(
      'packages/react/src/V.tsx',
      "const a = 'b';\n\nexport const V = () => <p>c</p>;\n",
    ),
    ['@typescript-eslint/no-unused-vars'],
  );
});

test('ESLint finds a broken rule of hooks', async () => {
  const code = [
    "import { useId } from 'react';",
    '',
    'export const V = ({ on }: { on: boolean }) => (on ? <p id={useId()} /> : null);',
    '',
  ].join('\n');
  assert.deepEqual(await rulesOf('packages/react/src/V.tsx', code), ['react-hooks/rules-of-hooks']);
});

test('the package ships its components and no file of a story or a test', async () => {
  const { isShipped } = await import(`${ROOT}packages/react/build.ts`);
  for (const path of ['', 'index.ts', 'components/Button/Button.tsx', 'form/FormControl.tsx'])
    assert.ok(isShipped(path), path);
  for (const path of [
    'components/Button/Button.stories.ts',
    'components/Button/Button.test.ts',
    'components/Button/example/Button.tsx',
    'components/Frame/stories/StoryBar.tsx',
    'components/Button/AGENTS.md',
    'test/StoryHost.tsx',
    'compositions/sign-in/SignIn.tsx',
    'screens/orders/Orders.tsx',
  ])
    assert.ok(!isShipped(path), path);
  assert.match(scripts.build, /^node build\.ts\b/);
  assert.deepEqual(files, ['CHANGELOG.md', 'dist']);
});

test('each command that React has is a command of Astro, but for the pictures that Astro checks', () => {
  const astro = manifest('astro').scripts;
  assert.deepEqual(
    Object.keys(scripts).filter((name) => !(name in astro)),
    ['visual:take'],
  );
  for (const name of ['test', 'pack-check']) assert.equal(scripts[name], astro[name], name);
  assert.match(scripts.typecheck, /^tsc .*--noEmit/);
});

test('the Storybook of each library has a port of its own', () => {
  const ports = ['astro', 'svelte', 'react'].map(
    (library) => /--port (\d+)/.exec(manifest(library).scripts.storybook)?.[1],
  );
  assert.equal(new Set(ports.filter(Boolean)).size, 3);
});
