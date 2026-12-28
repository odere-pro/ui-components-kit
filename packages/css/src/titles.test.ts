import { test } from 'vitest';
import assert from 'node:assert/strict';
import { blockOf, componentText } from './test/read.ts';

test('Part Q-10 the number in the title of a Part has the muted colour', () => {
  const number = blockOf(componentText('part'), ".ui-part > header [data-part='number']");
  assert.equal(number.trim(), 'color: var(--ui-color-muted);');
});
