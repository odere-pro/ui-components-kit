import { test } from 'vitest';
import assert from 'node:assert/strict';
import { componentClass } from './index.ts';

test('F-3 componentClass builds the base and the variant class', () => {
  assert.equal(componentClass('button'), 'ui-button');
  assert.equal(componentClass('button', 'primary'), 'ui-button ui-button--primary');
});
