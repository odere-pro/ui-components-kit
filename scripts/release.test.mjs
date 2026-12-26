import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { isPrivate } from './repo.mjs';

const url = (path) => new URL(`../${path}`, import.meta.url);
const read = (path) => readFileSync(url(path), 'utf8');
const packages = readdirSync(url('packages')).filter((name) => !name.startsWith('.'));
const ROOT = fileURLToPath(url('.'));
const publicPackages = packages.filter((name) => !isPrivate(ROOT, name));
const manifests = [
  JSON.parse(read('package.json')),
  ...packages.map((name) => JSON.parse(read(`packages/${name}/package.json`))),
];

test('F-6 Changesets is set up for public packages on main', () => {
  const config = JSON.parse(read('.changeset/config.json'));
  assert.equal(config.access, 'public');
  assert.equal(config.baseBranch, 'main');
  assert.equal(JSON.parse(read('package.json')).devDependencies['@changesets/cli'], 'catalog:');
});

test('F-6 the public packages share 1 version, and the release ignores a private package', () => {
  const { fixed, ignore } = JSON.parse(read('.changeset/config.json'));
  const names = (wanted) =>
    packages
      .filter((name) => isPrivate(ROOT, name) === wanted)
      .map((name) => `@odere-pro/ui-components-kit-${name}`);
  assert.equal(fixed.length, 1);
  assert.deepEqual([...fixed[0]].sort(), names(false).sort());
  for (const name of names(true)) assert.ok(ignore.includes(name), name);
});

test('F-6 no script in the workspace publishes or versions a package', () => {
  const scripts = manifests.flatMap((pkg) => Object.values(pkg.scripts ?? {}));
  assert.equal(
    scripts.filter((script) => /publish|changeset (version|tag)/.test(script)).length,
    0,
  );
});

test('F-6 each package checks its packed form with publint and attw', () => {
  for (const name of packages) {
    const script = JSON.parse(read(`packages/${name}/package.json`)).scripts['pack-check'];
    assert.match(script, /publint/, name);
    assert.match(script, /attw --pack/, name);
  }
});

test('F-6 make pkg pack runs the package checks and not the size budget', () => {
  const make = read('mk/workspace.mk');
  const recipe = make.split(/^pkg\.pack:/m)[1].split(/^\S/m)[0];
  assert.match(recipe, /turbo run pack-check/);
  assert.doesNotMatch(recipe, /size/);
});

const budgets = async (query, bytes) => {
  if (bytes === undefined) delete process.env.SIZE_BUDGET_BYTES;
  else process.env.SIZE_BUDGET_BYTES = bytes;
  const { default: entries } = await import(`${url('.size-limit.js').href}?${query}`);
  delete process.env.SIZE_BUDGET_BYTES;
  return entries;
};

test('F-6b the size budget covers each public package and reads SIZE_BUDGET_BYTES', async () => {
  assert.match(read('mk/workspace.mk'), /^pkg\.size:/m);
  const entries = await budgets('override', '123');
  const covered = new Set(entries.map((entry) => entry.name.split(':')[0]));
  assert.deepEqual(
    [...covered].sort(),
    publicPackages.map((name) => `@odere-pro/ui-components-kit-${name}`).sort(),
  );
  assert.ok(entries.every((entry) => entry.limit === '123 B'));
});

test('M-13 the size budget bundles each entry and measures the styles, the fonts and the files of each library', async () => {
  const entries = await budgets('default');
  const paths = entries.map((entry) => entry.path);
  for (const name of publicPackages) {
    const main = JSON.parse(read(`packages/${name}/package.json`)).exports['.'].default;
    const path = `packages/${name}/${main.replace('./', '')}`;
    assert.ok(
      entries.some((entry) => entry.path === path && entry.import),
      name,
    );
  }
  for (const path of [
    'packages/css/styles/{components,shared}/*.css',
    'packages/css/fonts/**/*.woff2',
    'packages/tokens/dist/tokens.css',
    'packages/astro/src/{components/*,form,list}/*.astro',
    'packages/svelte/dist/src/{components/*,form,list}/*.svelte',
  ])
    assert.ok(paths.includes(path), path);
  assert.ok(entries.every((entry) => /^[1-9]\d* B$/.test(entry.limit)));
});

test('M-13 make check-all runs the size budget with the budget of each entry', () => {
  const env = { ...process.env };
  for (const name of ['MAKEFLAGS', 'MFLAGS', 'MAKELEVEL', 'MAKEOVERRIDES', 'SIZE_BUDGET_BYTES'])
    delete env[name];
  const run = (...args) =>
    execFileSync('make', ['-n', '--no-print-directory', ...args], {
      cwd: ROOT,
      encoding: 'utf8',
      env,
    });
  assert.match(run('check-all'), /^SIZE_BUDGET_BYTES= pnpm exec size-limit$/m);
  assert.match(run('pkg', 'size', 'SIZE_BUDGET_BYTES=9'), /^SIZE_BUDGET_BYTES=9 pnpm/m);
});
