import { describe, expect, it } from 'vitest';
import { statTiles, statTilesProblems } from '../index.ts';

describe('W22-4 StatTiles: the tiles that the build refuses', () => {
  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(statTiles.fixtures))
      expect(statTilesProblems(fixture)).toEqual([]);
  });

  it('accepts an empty tiles array', () => {
    expect(statTilesProblems({ tiles: [] })).toEqual([]);
  });

  it('refuses a tile with an empty text and names the tile, so no dd is empty', () => {
    const good = { name: 'n', value: '1', detail: 'd', base: 'b' };
    expect(
      statTilesProblems({
        tiles: [
          good,
          { ...good, name: ' ' },
          { ...good, value: '' },
          { ...good, detail: '', base: ' ' },
        ],
      }),
    ).toEqual([
      'tile 2: the name is empty',
      'tile 3: the value is empty',
      'tile 4: the detail is empty',
      'tile 4: the base is empty',
    ]);
  });
});
