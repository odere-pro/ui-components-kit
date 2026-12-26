import { expect, it } from 'vitest';
import { animationNames } from './still.ts';

it('finds each animation of the styles', () => {
  expect(animationNames()).toContain('ui-dialog-enter');
  expect(animationNames().length).toBeGreaterThan(5);
});
