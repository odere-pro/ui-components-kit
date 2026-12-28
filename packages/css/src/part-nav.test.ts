import { test } from 'vitest';
import assert from 'node:assert/strict';
import { componentText, mediaOf, rulesOf } from './test/read.ts';

const inPartNav = ':where(:not(.ui-part-nav *))';

test('K-11 the line of a current link is on each link that is not in a PartNav', () => {
  const lines = rulesOf(componentText('link')).filter(({ declarations }) =>
    declarations.some((text) => text.startsWith('border-inline-start:')),
  );
  assert.deepEqual(
    lines.flatMap(({ selectors }) => selectors),
    [`.ui-link[aria-current='page']${inPartNav}`, `.ui-link[aria-current='location']${inPartNav}`],
  );
});

test('K-11 the current link of a PartNav keeps its place in the top bar', () => {
  const moved = rulesOf(componentText('frame')).filter(({ selectors }) =>
    selectors.some((text) => text.includes('[aria-current]:where')),
  );
  assert.deepEqual(
    moved.flatMap(({ selectors }) => selectors),
    [`.ui-frame > [data-slot='left'] .ui-link[aria-current]${inPartNav}`],
  );
});

test('WCAG 1.4.1 forced colours, which have 1 link colour, underline the current link', () => {
  const forced = rulesOf(mediaOf(componentText('part-nav'), '(forced-colors: active)'));
  assert.deepEqual(forced, [
    {
      selectors: ['.ui-part-nav .ui-link[aria-current]'],
      declarations: ['text-decoration-line: underline', 'text-decoration-color: LinkText'],
    },
  ]);
});
