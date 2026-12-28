import { test } from 'vitest';
import assert from 'node:assert/strict';
import { componentText, rulesOf } from './test/read.ts';

const rules = rulesOf(componentText('markdown'));
const declarationsOf = (selector: string) =>
  rules
    .filter(({ selectors }) => selectors.includes(selector))
    .flatMap((rule) => rule.declarations);

const CODE = 'code:not(pre *';

test('T-1 code in a line has the font of its text, italics and the colour of an option', () => {
  const css = componentText('markdown');
  assert.match(
    css,
    /\.ui-markdown code:not\(pre \*, \.ui-inline-diff \*\) \{\s*color: var\(--ui-color-code-option\);\s*font: inherit;\s*font-style: italic;\s*\}/,
  );
  assert.ok(css.includes(`.ui-markdown .ui-link ${CODE}`));
});

test('Markdown Q-18 a short ID stays on 1 line, and in a large title it can break when it is wider than the line', () => {
  assert.deepEqual(declarationsOf('.ui-markdown [data-unbroken]'), ['white-space: nowrap']);
  assert.match(
    componentText('markdown'),
    /:is\(h1, h2, h3\) \[data-unbroken\] \{\s*display: inline-block;\s*max-inline-size: 100%;\s*white-space: normal;/,
  );
});

test('Markdown Q-22 a title in a header of the root takes the ring of the root', () => {
  const css = componentText('markdown').replace(/\s+/g, ' ');
  assert.ok(css.includes('.ui-markdown:focus-visible > header > :is(h1, h2),'));
  assert.ok(css.includes(':not(:has(> :is(h1, h2), > header > :is(h1, h2)))'));
});
