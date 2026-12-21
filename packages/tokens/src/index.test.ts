import { test } from 'vitest';
import assert from 'node:assert/strict';
import { tokenPrefix, tokenName, tokenVar } from './index.ts';

test('F-3 token names use the --ui- prefix', () => {
  assert.equal(tokenPrefix, '--ui-');
  assert.equal(tokenName('space-1'), '--ui-space-1');
  assert.equal(tokenVar('space-1'), 'var(--ui-space-1)');
});
