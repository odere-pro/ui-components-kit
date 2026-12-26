import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { copyPatterns, placeCode } from './fixture-copied.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));

const temps = [];
after(() => temps.forEach((dir) => rmSync(dir, { recursive: true, force: true })));
const temp = (prefix) => {
  const dir = mkdtempSync(join(tmpdir(), prefix));
  temps.push(dir);
  return dir;
};

test('an app gets the code of each story 1 time, and a page for each example and page', () => {
  const [from, app] = [temp('copied-'), temp('fixture-copied-')];
  const add = (id, name, text) => {
    mkdirSync(join(from, id), { recursive: true });
    writeFileSync(join(from, id, name), text);
  };
  add('card--default', 'CardExample.astro', '<Card />');
  add('card-example--example', 'CardExample.astro', '<Card title="A" />');
  add('order--default', 'Order.astro', '<main />');
  add('order--late', 'Order.astro', '<main />');
  const list = [
    { id: 'card--default', kind: 'component', file: 'CardExample.astro' },
    { id: 'card-example--example', kind: 'example', file: 'CardExample.astro' },
    { id: 'order--default', kind: 'page', file: 'Order.astro' },
    { id: 'order--late', kind: 'page', file: 'Order.astro' },
  ];
  writeFileSync(join(from, 'stories.json'), JSON.stringify(list));
  assert.deepEqual(placeCode(from, app, 'astro'), ['card-example--example', 'order--default']);
  assert.deepEqual(readdirSync(join(app, 'src/copied')).sort(), [
    'card--default',
    'card-example--example',
    'order--default',
  ]);
  assert.match(
    readFileSync(join(app, 'src/pages/copied/order--default.astro'), 'utf8'),
    /import Copy from '..\/..\/copied\/order--default\/Order.astro';/,
  );
  placeCode(from, app, 'svelte');
  assert.ok(existsSync(join(app, 'src/routes/copied/order--default/+page.svelte')));
  placeCode(from, app, 'react');
  assert.match(
    readFileSync(join(app, 'src/pages/copied/order--default.tsx'), 'utf8'),
    /import Copy from '..\/..\/copied\/order--default\/Order.astro';\n\nexport default function Page/,
  );
});

test('the astro app gets each pattern as a page', () => {
  const app = temp('fixture-patterns-');
  copyPatterns(ROOT, app);
  assert.deepEqual(
    readdirSync(join(app, 'src/pages/pattern-example')).sort(),
    readdirSync(join(ROOT, 'packages/astro/examples/patterns')).sort(),
  );
});
