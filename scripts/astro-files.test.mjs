import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

const rulesOf = async (filePath, code) => {
  const { ESLint } = await import('eslint');
  const [result] = await new ESLint({ cwd: ROOT }).lintText(code, { filePath });
  return result.messages.map((message) => message.ruleId);
};

const importIn = {
  frontmatter: (path) => `---\nimport { x } from '${path}';\n---\n\n<p>{x}</p>\n`,
  script: (path) => `<p>a</p>\n<script>\n  import { x } from '${path}';\n  x();\n</script>\n`,
};

test('M-12 the layer rule holds in the frontmatter and in the script of an Astro file', async () => {
  for (const [place, code] of Object.entries(importIn)) {
    assert.deepEqual(
      await rulesOf('packages/tokens/src/V.astro', code('../../css/src/index.ts')),
      ['boundaries/dependencies'],
      place,
    );
    assert.deepEqual(
      await rulesOf('packages/astro/src/V.astro', code('../../core/src/index.ts')),
      [],
      place,
    );
  }
});

test('M-12 ESLint finds a value that an Astro file does not use', async () => {
  assert.deepEqual(
    await rulesOf('packages/astro/src/V.astro', "---\nconst a = 'b';\n---\n\n<p>c</p>\n"),
    ['@typescript-eslint/no-unused-vars'],
  );
});

const format = async (source) => {
  const prettier = await import('prettier');
  const filepath = `${ROOT}packages/astro/src/V.astro`;
  return prettier.format(source, { ...(await prettier.resolveConfig(filepath)), filepath });
};

test('M-12 Prettier formats an Astro file', async () => {
  assert.equal(
    await format('---\nconst a = "b"\n---\n<p   class="c">{a}</p>\n'),
    '---\nconst a = \'b\';\n---\n\n<p class="c">{a}</p>\n',
  );
});

test('M-12 the format puts no white space between a slot and the text of an inline element', async () => {
  const label = 'a'.repeat(60);
  const source = `<a href="#${label}">${label}<b>c</b></a><i>${label}</i>\n`;
  const inside = (await format(source)).replace(/<\/?[a-z][^>]*>/g, '').replace(/\n$/, '');
  assert.equal(inside, `${label}c${label}`);
});

test('M-12 the type check of the Astro package and of the fixture app runs astro check', () => {
  for (const path of ['packages/astro/package.json', 'fixtures/astro-app/package.json'])
    assert.match(JSON.parse(read(path)).scripts.typecheck, /astro check/, path);
  assert.match(read('scripts/fixture-check.mjs'), /\['run', 'typecheck'\]/);
});

test('M-12 the Astro tools are pinned, and the fixture app has the versions of the catalog', () => {
  const catalog = read('pnpm-workspace.yaml');
  const pinned = (name) =>
    new RegExp(`^ {2}'?${name}'?: (\\d+\\.\\d+\\.\\d+)$`, 'm').exec(catalog)?.[1];
  const fixture = JSON.parse(read('fixtures/astro-app/package.json'));
  for (const name of ['eslint-plugin-astro', 'prettier-plugin-astro'])
    assert.ok(pinned(name), name);
  const versions = { ...fixture.devDependencies, astro: fixture.dependencies.astro };
  for (const [name, version] of Object.entries(versions)) assert.equal(version, pinned(name), name);
});
