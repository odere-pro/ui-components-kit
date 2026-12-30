import { describe, expect, it } from 'vitest';
import { keyShortcuts } from './key-shortcuts.ts';

describe('the keys of a control for a screen reader', () => {
  it('names each sign as aria-keyshortcuts does', () => {
    expect(keyShortcuts(['Ctrl', 'j'])).toBe('Control+J');
    expect(keyShortcuts(['⌥', '⇧', '↵'])).toBe('Alt+Shift+Enter');
    expect(keyShortcuts(['F1'])).toBe('F1');
  });

  it('gives the 2 sets of a Mac and another computer, each 1 time', () => {
    expect(keyShortcuts(['Ctrl', 'J'], ['⌘', 'J'])).toBe('Control+J Meta+J');
    expect(keyShortcuts(['Esc'], ['Esc'])).toBe('Escape');
  });

  it('gives nothing with no keys', () => {
    expect(keyShortcuts(undefined, undefined)).toBeUndefined();
  });
});
