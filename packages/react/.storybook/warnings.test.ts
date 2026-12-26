import { expect, it, vi } from 'vitest';
import { holdWarnings } from './warnings.ts';

it('fails a story that writes an error, and gives the console back', () => {
  const error = vi.fn();
  const log = { error };
  const warnings = holdWarnings(log);
  expect(() => warnings.check()).not.toThrow();
  log.error('Invalid DOM property `%s`', 'class');
  expect(error).toHaveBeenCalledOnce();
  expect(() => warnings.check()).toThrow('Invalid DOM property');
  warnings.stop();
  expect(log.error).toBe(error);
});

it('leaves an Error to Storybook, because a play test that fails writes one', () => {
  const log = { error: vi.fn() };
  const warnings = holdWarnings(log);
  log.error(new Error('expected 1 to be 2'));
  expect(() => warnings.check()).not.toThrow();
});
