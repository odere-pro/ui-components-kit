import { test } from 'vitest';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { blockOf, components, componentText, importsOf, mediaOf, rulesOf } from './test/read.ts';

const LINK = ".ui-link[data-part='heading-link']";
const link = readFileSync(join(components, '..', 'shared', 'heading-link.css'), 'utf8');

test('Part Q-10 the number in the title of a Part has the muted colour', () => {
  const number = blockOf(componentText('part'), ".ui-part > header [data-part='number']");
  assert.equal(number.trim(), 'color: var(--ui-color-muted);');
});

test('Section Q-5 the number in the title of a Section has the muted colour', () => {
  const number = blockOf(
    componentText('section'),
    ".ui-section > :is(h2, h3) > [data-part='number']",
  );
  assert.equal(number.trim(), 'color: var(--ui-color-muted);');
});

test('K-11 the heading link is muted, has no underline and stands 5 px after the title', () => {
  const rule = rulesOf(link).find(({ selectors }) => selectors.includes(LINK));
  assert.deepEqual(rule?.declarations, [
    'margin-inline-start: var(--ui-space-2)',
    'color: var(--ui-color-muted)',
    'text-decoration-line: none',
  ]);
  assert.ok(importsOf(componentText('section')).includes('../shared/heading-link.css'));
});

test('K-11 the heading link hides only on a device with hover, and keeps its place', () => {
  assert.equal(link.split('opacity: 0').length, 2);
  assert.match(mediaOf(link, '(hover: hover)'), /:not\(:hover\)\s+> .*:not\(:focus-visible\)/);
  assert.match(mediaOf(link, '(hover: hover)'), /\{\s*opacity: 0;\s*\}/);
});

test('Section Q-6 the heading link does not print', () => {
  for (const [text, selector] of [
    [mediaOf(link, 'print'), LINK],
    [link, `[data-mode='print'] ${LINK}`],
  ] as const)
    assert.ok(
      rulesOf(text).some(
        ({ selectors, declarations }) =>
          selectors.includes(selector) && declarations.includes('display: none'),
      ),
      selector,
    );
});
