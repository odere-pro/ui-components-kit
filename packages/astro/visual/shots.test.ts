import { describe, expect, it } from 'vitest';
import { NARROW_TAG, PRINT_TAG, shotsOf } from './shots.ts';

const paths = (storyId: string, mode: 'light' | 'dark', tags: string[] = []) =>
  shotsOf(storyId, mode, tags).map(({ path }) => path);

describe('the screenshots of a story', () => {
  it('VR-1 takes each story in its mode', () => {
    expect(paths('components-button--seal', 'light')).toEqual(['light/components-button__seal']);
    expect(paths('components-button--seal', 'dark')).toEqual(['dark/components-button__seal']);
  });

  it('VR-2 adds classic, print and 390 px for the Default story', () => {
    expect(paths('components-button--default', 'light')).toEqual([
      'light/components-button__default',
      'classic-light/components-button__default',
    ]);
    expect(paths('components-button--default', 'dark')).toEqual([
      'dark/components-button__default',
      'classic-dark/components-button__default',
      'narrow-dark/components-button__default',
      'print/components-button__default',
    ]);
  });

  it('VR-11 adds 390 px or print for a story with the tag', () => {
    expect(paths('components-table--long', 'dark', ['test', NARROW_TAG])).toEqual([
      'dark/components-table__long',
      'narrow-dark/components-table__long',
    ]);
    expect(paths('components-table--long', 'dark', [PRINT_TAG])).toEqual([
      'dark/components-table__long',
      'print/components-table__long',
    ]);
    expect(paths('components-table--long', 'light', [NARROW_TAG, PRINT_TAG])).toEqual([
      'light/components-table__long',
    ]);
    expect(paths('components-table--default', 'dark', [NARROW_TAG, PRINT_TAG])).toHaveLength(4);
  });
});
