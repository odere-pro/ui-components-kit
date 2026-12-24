import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const ROOT = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, ROOT), 'utf8');
const filesOf = (folder, end) =>
  readdirSync(fileURLToPath(new URL(folder, ROOT)))
    .filter((name) => name.endsWith(end))
    .map((name) => `${folder}${name}`);

const nameOf = (block) => block.replace(/(?:^|-)(\w)/g, (_, letter) => letter.toUpperCase());

export const hoverBlocks = (css) =>
  [...css.matchAll(/([^{};]*:hover[^{};]*)\{/g)].flatMap(([, selector]) =>
    selector
      .split(',')
      .map((part) => /\.ui-([\w-]+)/.exec(part)?.[1])
      .filter(Boolean),
  );

export const saysHover = (spec) => {
  const row = /^\| hover\b[^|]*\|[^\n]*$/m.exec(spec)?.[0];
  return row !== undefined && !/\| No change\b/.test(row);
};

test('a component with a hover look says it in the States of its spec', () => {
  const css = ['components/', 'shared/'].flatMap((folder) =>
    filesOf(`packages/css/styles/${folder}`, '.css'),
  );
  const names = new Set(css.flatMap((file) => hoverBlocks(read(file))).map(nameOf));
  assert.ok(names.has('Button') && names.has('Menu'));
  assert.deepEqual(
    [...names].filter((name) => !saysHover(read(`specs/${name}.md`))),
    [],
  );
});

test('the hover check reads each selector and refuses a spec with no hover look', () => {
  assert.deepEqual(
    hoverBlocks('.ui-link:hover, .ui-part-nav .ui-link:hover:not(a) { color: red }'),
    ['link', 'part-nav'],
  );
  assert.equal(saysHover('| hover option | The pointer is over an option | Ink at 7% |'), true);
  assert.equal(saysHover('| hover | The pointer is over the control | No change (K-4) |'), false);
  assert.equal(saysHover('| default | Always | Text |'), false);
});
