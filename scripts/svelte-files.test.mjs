import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const { scripts, files } = JSON.parse(read('packages/svelte/package.json'));

const rulesOf = async (filePath, code) => {
  const { ESLint } = await import('eslint');
  const [result] = await new ESLint({ cwd: ROOT }).lintText(code, { filePath });
  return result.messages.map((message) => message.ruleId);
};

const importing = (path) =>
  `<script lang="ts">\n  import { x } from '${path}';\n</script>\n\n<p>{x}</p>\n`;

test('the layer rule holds in the script of a Svelte file', async () => {
  const inSvelte = (path) => rulesOf('packages/svelte/src/V.svelte', importing(path));
  assert.deepEqual(await inSvelte('../../core/src/index.ts'), []);
  assert.deepEqual(await inSvelte('../../astro/src/index.ts'), ['boundaries/dependencies']);
  assert.deepEqual(
    await rulesOf('packages/tokens/src/V.svelte', importing('../../css/src/index.ts')),
    ['boundaries/dependencies'],
  );
});

test('ESLint finds a value that a Svelte file does not use', async () => {
  assert.deepEqual(
    await rulesOf(
      'packages/svelte/src/V.svelte',
      '<script lang="ts">\n  const a = \'b\';\n</script>\n\n<p>c</p>\n',
    ),
    ['@typescript-eslint/no-unused-vars'],
  );
});

test('Prettier formats a Svelte file', async () => {
  const prettier = await import('prettier');
  const filepath = `${ROOT}packages/svelte/src/V.svelte`;
  const options = { ...(await prettier.resolveConfig(filepath)), filepath };
  assert.equal(
    await prettier.format('<script>\nconst a = "b"\n</script>\n<p   class="c">{a}</p>\n', options),
    '<script>\n  const a = \'b\';\n</script>\n\n<p class="c">{a}</p>\n',
  );
});

test('the type check of the Svelte package runs svelte-check and fails on a warning', () => {
  assert.match(scripts.typecheck, /svelte-check .*--fail-on-warnings/);
});

test('the package ships its components and no file of a story or a test', async () => {
  const { isShipped } = await import(`${ROOT}packages/svelte/build.ts`);
  for (const path of ['', 'index.ts', 'components/Badge/Badge.svelte', 'form/FormControl.svelte'])
    assert.ok(isShipped(path), path);
  for (const path of [
    'components/Badge/Badge.stories.ts',
    'components/Badge/Badge.test.ts',
    'a11y-fault',
    'compositions/sign-in/SignIn.svelte',
    'guide/kit/Page.svelte',
    'screens/orders/Orders.svelte',
    'test/StoryHost.svelte',
  ])
    assert.ok(!isShipped(path), path);
  assert.match(scripts.build, /^node build\.ts\b/);
  assert.deepEqual(files, ['CHANGELOG.md', 'dist']);
});

test('each library has the same commands, so a repo check runs in both', () => {
  const astro = JSON.parse(read('packages/astro/package.json')).scripts;
  assert.deepEqual(Object.keys(scripts).sort(), Object.keys(astro).sort());
  for (const name of ['test', 'measure', 'visual', 'visual:update', 'pack-check'])
    assert.equal(scripts[name], astro[name], name);
  const port = (script) => /--port (\d+)/.exec(script)?.[1];
  assert.notEqual(port(scripts.storybook), port(astro.storybook));
});
