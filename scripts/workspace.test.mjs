import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('F-1 root package.json is private, pinned and uses the catalog', () => {
  const pkg = JSON.parse(read('package.json'));
  assert.equal(pkg.private, true);
  assert.match(pkg.packageManager, /^pnpm@\d+\.\d+\.\d+$/);
  for (const name of ['turbo', 'typescript']) {
    assert.equal(pkg.devDependencies[name], 'catalog:');
  }
});

test('F-1 workspace file lists packages and a pinned catalog', () => {
  const text = read('pnpm-workspace.yaml');
  assert.match(text, /packages\/\*/);
  assert.match(text, /^catalog:/m);
  assert.doesNotMatch(text, /[\^~]\d/);
});

test('F-1 turbo, tsconfig, npmrc and lockfile exist', () => {
  assert.ok(JSON.parse(read('turbo.json')).tasks);
  assert.equal(JSON.parse(read('tsconfig.base.json')).compilerOptions.strict, true);
  assert.match(read('.npmrc'), /engine-strict=true/);
  assert.ok(existsSync(new URL('../pnpm-lock.yaml', import.meta.url)));
});

test('F-2 lint tools are pinned in the catalog and the lint script runs them', () => {
  const pkg = JSON.parse(read('package.json'));
  const catalog = read('pnpm-workspace.yaml');
  for (const name of ['eslint', 'eslint-plugin-boundaries', 'stylelint', 'prettier']) {
    assert.equal(pkg.devDependencies[name], 'catalog:');
    assert.match(catalog, new RegExp(`^  '?${name}'?: \\d+\\.\\d+\\.\\d+$`, 'm'));
  }
  for (const tool of ['eslint', 'stylelint', 'prettier']) {
    assert.match(pkg.scripts.lint, new RegExp(tool));
  }
});

test('F-2 ESLint config sets the layer order tokens, css, core, then the libraries', () => {
  const text = read('eslint.config.mjs');
  assert.match(text, /boundaries/);
  const order = ['tokens', 'css', 'core', 'astro', 'svelte'].map((name) =>
    text.indexOf(`'${name}'`),
  );
  assert.ok(order.every((index) => index >= 0));
  assert.deepEqual(
    order,
    [...order].sort((a, b) => a - b),
  );
});

test('F-2 style and format config files exist', () => {
  assert.ok(existsSync(new URL('../stylelint.config.mjs', import.meta.url)));
  assert.ok(JSON.parse(read('.prettierrc.json')));
  assert.match(read('.prettierignore'), /pnpm-lock\.yaml/);
});

test('F-1 make dev install target exists', () => {
  assert.match(read('mk/workspace.mk'), /^dev\.install:/m);
});

test('F-16 ESLint parses TypeScript in a package with no fatal message', async () => {
  const { ESLint } = await import('eslint');
  const eslint = new ESLint({ cwd: fileURLToPath(new URL('..', import.meta.url)) });
  const [result] = await eslint.lintText(
    'export type Size = "s" | "m";\nexport const size = (value: Size): Size => value;\n',
    { filePath: 'packages/core/src/virtual.ts' },
  );
  assert.equal(result.fatalErrorCount, 0);
  assert.deepEqual(result.messages, []);
});

test('F-16 typescript-eslint is pinned in the catalog', () => {
  assert.match(read('pnpm-workspace.yaml'), /^ {2}typescript-eslint: \d+\.\d+\.\d+$/m);
  assert.equal(JSON.parse(read('package.json')).devDependencies['typescript-eslint'], 'catalog:');
});
