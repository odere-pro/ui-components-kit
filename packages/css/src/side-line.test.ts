import { test } from 'vitest';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { blockOf, components, rulesOf, withImports } from './test/read.ts';

const WIDE = '@container ui-frame (width >= 880px)';

for (const [name, root] of [
  ['toc', '.ui-toc'],
  ['part-nav', '.ui-part-nav'],
] as const) {
  const css = withImports(join(components, `${name}.css`));
  const link = `.ui-frame > aside ${root} .ui-link`;

  test(`K-11 a label of the ${name} has 1 line in a side column from 880 px`, () => {
    const lines = rulesOf(blockOf(css, WIDE)).filter(({ selectors }) => selectors.includes(link));
    const declarations = lines.flatMap((rule) => rule.declarations);
    for (const line of [
      'max-inline-size: 100%',
      'overflow: hidden',
      'text-overflow: ellipsis',
      'white-space: nowrap',
    ])
      assert.ok(declarations.includes(line), line);
    const others = rulesOf(css.replace(blockOf(css, WIDE), '')).filter(
      ({ selectors }) => !selectors.every((selector) => selector.endsWith("[data-part='time']")),
    );
    assert.doesNotMatch(JSON.stringify(others), /text-overflow|nowrap/);
  });

  test(`K-11 the ${name} is not wider than its place in a grid`, () => {
    const box = rulesOf(blockOf(css, WIDE)).filter(({ selectors }) =>
      selectors.includes(`.ui-frame > aside ${root}`),
    );
    assert.deepEqual(
      box.flatMap(({ declarations }) => declarations),
      ['min-inline-size: 0'],
    );
  });

  test(`L-4 nothing but the link itself cuts a row of the ${name}`, () => {
    const cuts = rulesOf(css).filter(({ declarations }) =>
      declarations.some((text) => text.startsWith('overflow:')),
    );
    for (const { selectors } of cuts)
      for (const selector of selectors) assert.match(selector, /\.ui-link$/);
  });
}
