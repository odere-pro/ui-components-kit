import { test } from 'vitest';
import assert from 'node:assert/strict';
import { layerOrder, layerStatement } from './index.ts';

test('F-3 css layers keep a fixed order', () => {
  assert.deepEqual(layerOrder, ['reset', 'tokens', 'base', 'components']);
  assert.equal(layerStatement(), '@layer reset, tokens, base, components;');
});
