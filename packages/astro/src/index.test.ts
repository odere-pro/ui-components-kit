import { test } from 'vitest';
import assert from 'node:assert/strict';
import * as core from '@odere-pro/ui-components-kit-core';
import * as entry from './index.ts';

test('L-5 the entry gives only rootAttributes, the function of core', () => {
  assert.deepEqual(Object.keys(entry), ['rootAttributes']);
  assert.equal(entry.rootAttributes, core.rootAttributes);
});
