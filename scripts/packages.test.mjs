import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { LIBRARIES } from './readme-components.mjs';

const names = ['tokens', 'css', 'core', 'icons', 'markdown', 'astro', 'svelte', 'react'];
const outside = {
  markdown: [
    'github-slugger',
    'mdast-util-from-markdown',
    'mdast-util-gfm',
    'micromark-extension-gfm',
  ],
};
const url = (path) => new URL(`../${path}`, import.meta.url);
const manifest = (name) => JSON.parse(readFileSync(url(`packages/${name}/package.json`), 'utf8'));

for (const name of names) {
  test(`F-3 ${name} has the scope, the publish config and the exports`, () => {
    const pkg = manifest(name);
    assert.equal(pkg.name, `@odere-pro/ui-components-kit-${name}`);
    assert.deepEqual(pkg.publishConfig, { access: 'public', provenance: true });
    assert.ok(pkg.exports['.'].types);
    assert.ok(pkg.exports['.'].default);
    assert.equal(pkg.type, 'module');
    assert.ok(!pkg.scripts || !/publish/.test(Object.values(pkg.scripts).join(' ')));
  });

  test(`H-5 ${name} names its repository, its home page and its issues`, () => {
    const pkg = manifest(name);
    const home = 'https://github.com/odere-pro/ui-components-kit';
    assert.deepEqual(pkg.repository, {
      type: 'git',
      url: `git+${home}.git`,
      directory: `packages/${name}`,
    });
    if (!LIBRARIES.includes(name))
      assert.equal(pkg.homepage, `${home}/tree/main/packages/${name}#readme`);
    assert.deepEqual(pkg.bugs, { url: `${home}/issues` });
  });

  test(`L-12 ${name} has keywords, engines and a README with the install step`, () => {
    const pkg = manifest(name);
    assert.ok(pkg.keywords.length > 0);
    assert.match(pkg.engines.node, /^>=\d+$/);
    const readme = readFileSync(url(`packages/${name}/README.md`), 'utf8');
    assert.ok(readme.startsWith(`# ${pkg.name}\n`));
    assert.match(readme, new RegExp(`npm install .*${pkg.name}`));
    assert.match(readme, new RegExp(`(?:from|import) '${pkg.name}`));
  });

  test(`F-3 ${name} has no runtime dependency outside the workspace but those of a decision record`, () => {
    const dependencies = manifest(name).dependencies ?? {};
    const allowed = outside[name] ?? [];
    for (const [dependency, range] of Object.entries(dependencies)) {
      if (allowed.includes(dependency)) {
        assert.match(range, /^\d+\.\d+\.\d+$/);
        continue;
      }
      assert.ok(dependency.startsWith('@odere-pro/ui-components-kit-'), dependency);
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
