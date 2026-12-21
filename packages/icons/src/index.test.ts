import { test } from 'vitest';
import assert from 'node:assert/strict';
import { iconSizes, iconSize } from './index.ts';

test('F-3 icon sizes are fixed pixel values', () => {
  assert.deepEqual(iconSizes, { sm: 16, md: 20, lg: 24 });
  assert.equal(iconSize('md'), 20);
});
