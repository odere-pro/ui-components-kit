import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const names = ['tokens', 'css', 'core', 'icons', 'astro'];
const url = (path) => new URL(`../${path}`, import.meta.url);
const manifest = (name) => JSON.parse(readFileSync(url(`packages/${name}/package.json`), 'utf8'));

for (const name of names) {
  test(`F-3 ${name} has the scope, the publish config and the exports`, () => {
    const pkg = manifest(name);
    assert.equal(pkg.name, `@odere-pro/${name}`);
    assert.deepEqual(pkg.publishConfig, { access: 'public', provenance: true });
    assert.ok(pkg.exports['.'].types);
    assert.ok(pkg.exports['.'].default);
    assert.equal(pkg.type, 'module');
    assert.ok(!pkg.scripts || !/publish/.test(Object.values(pkg.scripts).join(' ')));
  });

  test(`F-3 ${name} has no runtime dependency outside the workspace`, () => {
    const dependencies = manifest(name).dependencies ?? {};
    for (const [dependency, range] of Object.entries(dependencies)) {
      assert.ok(dependency.startsWith('@odere-pro/'), dependency);
      assert.match(range, /^workspace:/);
    }
  });

  test(`F-3 ${name} has a test, a source file and an AGENTS.md`, () => {
    for (const file of ['AGENTS.md', 'src/index.ts', 'src/index.test.ts', 'tsconfig.json']) {
      assert.ok(existsSync(url(`packages/${name}/${file}`)), file);
    }
  });
}

for (const name of names) {
  test(`F-3 ${name} runs its tests with Vitest from the catalog`, () => {
    const pkg = manifest(name);
    assert.match(pkg.scripts.test, /^vitest run/);
    assert.equal(pkg.devDependencies?.vitest, 'catalog:');
  });
}
