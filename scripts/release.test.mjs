import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const url = (path) => new URL(`../${path}`, import.meta.url);
const read = (path) => readFileSync(url(path), 'utf8');
const packages = readdirSync(url('packages')).filter((name) => !name.startsWith('.'));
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

test('F-6 make pack-check runs the package checks and not the size budget', () => {
  const make = read('mk/workspace.mk');
  const recipe = make.split(/^pack-check:/m)[1].split(/^\S/m)[0];
  assert.match(recipe, /turbo run pack-check/);
  assert.doesNotMatch(recipe, /size/);
});

test('F-6b the size budget covers each package and reads SIZE_BUDGET_BYTES', async () => {
  assert.match(read('mk/workspace.mk'), /^size-check:/m);
  process.env.SIZE_BUDGET_BYTES = '123';
  const { default: entries } = await import(`${url('.size-limit.js').href}?budget`);
  delete process.env.SIZE_BUDGET_BYTES;
  assert.deepEqual(
    entries.map((entry) => entry.name).sort(),
    packages.map((n) => `@odere-pro/${n}`).sort(),
  );
  assert.ok(entries.every((entry) => entry.limit === '123 B'));
});
