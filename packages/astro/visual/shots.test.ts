import { describe, expect, it } from 'vitest';
import { NARROW_TAG, NONE_TAG, ONE_MODE_TAG, PRINT_TAG, modeOfShot, shotsOf } from './shots.ts';

const paths = (storyId: string, mode: 'light' | 'dark', tags: string[] = []) =>
  shotsOf(storyId, mode, tags).map(({ path }) => path);

describe('the screenshots of a story', () => {
  it.for(['light', 'dark'] as const)('VR-12 knows the mode of each image, %s', (mode) => {
    const all = paths('components-button--default', mode, [NARROW_TAG, PRINT_TAG]);
    expect([...new Set(all.map(modeOfShot))]).toEqual([mode]);
  });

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

  it('VR-12 takes a story that sets its own mode 1 time, and a story with no image never', () => {
    const print = 'components-pagetitle--print';
    expect(paths(print, 'light', [ONE_MODE_TAG])).toEqual(['light/components-pagetitle__print']);
    expect(paths(print, 'dark', [ONE_MODE_TAG])).toEqual([]);
    expect(paths('components-pagetitle--word', 'light', [NONE_TAG])).toEqual([]);
    expect(paths('components-pagetitle--word', 'dark', [NONE_TAG])).toEqual([]);
  });
});
