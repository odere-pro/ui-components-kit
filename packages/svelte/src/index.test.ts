import { expect, it } from 'vitest';
import * as core from '@odere-pro/ui-components-kit-core';
import * as entry from './index.ts';

it('L-5 the entry gives only rootAttributes, the function of core', () => {
  expect(Object.keys(entry)).toEqual(['rootAttributes']);
  expect(entry.rootAttributes).toBe(core.rootAttributes);
});
