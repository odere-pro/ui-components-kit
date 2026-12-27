import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { packagesFor } from './fixture-check.mjs';

const KIT = new URL('../fixtures/sveltekit-app/', import.meta.url);
const REACT = new URL('../fixtures/react-app/', import.meta.url);
const ROOT = fileURLToPath(new URL('..', import.meta.url));

for (const [app, folder, library] of [
  ['SvelteKit', KIT, 'svelte'],
  ['React', REACT, 'react'],
])
  test(`the ${app} app declares the packages of the install line, hides the others and gets the tarball of each`, () => {
    const scoped = (...names) => names.map((name) => `@odere-pro/ui-components-kit-${name}`);
    const { found, problems } = packagesFor(ROOT, fileURLToPath(folder));
    assert.deepEqual(problems, []);
    const names = found.map(({ name }) => name).sort();
    assert.deepEqual(names, scoped('core', 'css', 'icons', 'markdown', library, 'tokens').sort());
    const workspace = readFileSync(new URL('pnpm-workspace.yaml', folder), 'utf8');
    const overrides = [
      ...workspace.matchAll(
        /^ {2}'(@odere-pro\/ui-components-kit-([\w-]+))': file:tarballs\/\2\.tgz$/gm,
      ),
    ];
    assert.deepEqual(
      overrides.map(([, name]) => name),
      names,
    );
    const { dependencies } = JSON.parse(readFileSync(new URL('package.json', folder), 'utf8'));
    assert.deepEqual(
      Object.keys(dependencies).filter((name) => name.startsWith('@odere-pro/ui-components-kit-')),
      scoped('core', 'css', 'icons', 'markdown', library),
    );
    assert.match(workspace, /^hoist: false$/m);
    assert.match(workspace, /^strictPeerDependencies: true$/m);
  });

test('the React app has the versions of the catalog, and no framework or router', () => {
  const catalog = readFileSync(new URL('../pnpm-workspace.yaml', import.meta.url), 'utf8');
  const { dependencies, devDependencies } = JSON.parse(
    readFileSync(new URL('package.json', REACT), 'utf8'),
  );
  const others = Object.entries({ ...dependencies, ...devDependencies }).filter(
    ([name]) => !name.startsWith('@odere-pro/'),
  );
  for (const [name, version] of others)
    assert.match(catalog, new RegExp(`^ {2}'?${name}'?: ${version.replaceAll('.', '\\.')}$`, 'm'));
  assert.deepEqual(others.map(([name]) => name).sort(), [
    '@types/react',
    '@types/react-dom',
    '@vitejs/plugin-react',
    'playwright',
    'react',
    'react-dom',
    'typescript',
    'vite',
  ]);
});
