import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  LIBRARIES,
  START,
  END,
  fill,
  findStory,
  loadComponents,
  makeReadme,
  readDescription,
  readmePath,
  renderList,
  storybook,
} from './readme-components.mjs';
import { isPrivate } from './repo.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const manifest = (library) =>
  JSON.parse(readFileSync(`${ROOT}packages/${library}/package.json`, 'utf8'));
const meta = (title, id, story = 'Default') =>
  `export default { title: '${title}', id: '${id}' };\nexport const ${story} = {};\n`;

for (const library of LIBRARIES) {
  test(`F-7 the README of ${library} lists each component as it is now`, () => {
    assert.equal(
      readFileSync(readmePath(ROOT, library), 'utf8'),
      makeReadme(ROOT, library),
      'the list is old: run make docs readme',
    );
  });

  test(`F-7 the README and the npm page of ${library} link to its Storybook`, () => {
    const readme = readFileSync(readmePath(ROOT, library), 'utf8');
    assert.ok(readme.includes(`(${storybook(library)})`));
    assert.equal(manifest(library).homepage, storybook(library));
  });
}

test('F-7 a component has the same name, use and story in each library', () => {
  const [first, ...others] = LIBRARIES;
  const all = loadComponents(ROOT, first);
  assert.ok(all.length > 60);
  assert.equal(new Set(all.map(({ story }) => story)).size, all.length);
  for (const library of others) {
    const own = loadComponents(ROOT, library);
    const names = new Set(own.map(({ name }) => name));
    const wanted = isPrivate(ROOT, library) ? all.filter(({ name }) => names.has(name)) : all;
    assert.deepEqual(own, wanted, library);
  }
});

test('a private library lists only the components that it has, a public one each', () => {
  const root = mkdtempSync(join(tmpdir(), 'readme-components-'));
  const write = (path, text) => {
    mkdirSync(dirname(join(root, path)), { recursive: true });
    writeFileSync(join(root, path), text);
  };
  for (const name of ['Card', 'Chip'])
    write(`packages/core/advice/${name}.md`, `---\ndescription: ${name}.\n---\n`);
  write(
    'packages/react/src/components/Card/Card.stories.ts',
    meta('Components/Content/Card', 'card'),
  );
  write('packages/react/package.json', '{ "private": true }');
  assert.deepEqual(
    loadComponents(root, 'react').map(({ name }) => name),
    ['Card'],
  );
  write('packages/react/package.json', '{}');
  assert.throws(() => loadComponents(root, 'react'), /Chip/);
  rmSync(root, { recursive: true, force: true });
});

test('the README of React is one of the lists', () => {
  assert.deepEqual(LIBRARIES, ['astro', 'svelte', 'react']);
});

test('the link goes to the page of the component, not to a page of its checks', () => {
  const texts = [
    meta('Components/AI overlay/Aura/Checks', 'aura'),
    meta('Components/AI overlay/Aura', 'aura-control', 'SealButton'),
  ];
  assert.deepEqual(findStory('Aura', texts), {
    story: 'aura-control--seal-button',
    group: 'AI overlay',
  });
  assert.deepEqual(findStory('Dialog', [meta('Compositions/Overlays/Dialog (modal)', 'dialog')]), {
    story: 'dialog--default',
    group: 'Overlays',
  });
  assert.equal(findStory('Part', [meta('Layouts/Part', 'part')]).group, 'Layouts');
  assert.throws(() => findStory('Card', [meta('Components/Text/OldCard', 'card')]), /Card/);
  assert.throws(() => findStory('Card', []), /Card/);
});

test('a component of an unknown group stops the script', () => {
  const component = { name: 'Map', use: 'A map.', story: 'map--default', group: 'Places' };
  assert.throws(() => renderList([component], 'astro'), /Map/);
});

test('a description keeps its marks, and a bar does not break the table', () => {
  const use = readDescription('---\ndescription: "A row: one | two."\n---\n');
  assert.equal(use, 'A row: one | two.');
  assert.equal(readDescription('---\ndescription: A plain text.\n---\n'), 'A plain text.');
  const list = renderList([{ name: 'Row', use, story: 'row--default', group: 'Data' }], 'astro');
  assert.ok(list.endsWith('| A row: one \\| two. |'));
});

test('the list goes between the 2 marks, and the other text stays', () => {
  const readme = `# Name\n\n${START}\nold\n${END}\n\n## Install\n`;
  assert.equal(fill(readme, 'new'), `# Name\n\n${START}\n\nnew\n\n${END}\n\n## Install\n`);
  for (const broken of ['# Name\n', `${START}\n`, `${END}\n`, readme + readme])
    assert.throws(() => fill(broken, 'new'), /exactly 1 time/);
});
