import { describe, expect, it } from 'vitest';
import { statTiles, statTilesProblems, type StatTilesProps } from '../index.ts';

describe('W22-4 StatTiles: the tiles that the build refuses', () => {
  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(statTiles.fixtures))
      expect(statTilesProblems(fixture)).toEqual([]);
  });

  it('accepts an empty tiles array', () => {
    expect(statTilesProblems({ tiles: [] })).toEqual([]);
  });

  it('S-1 accepts a tile with a name and a value only', () => {
    expect(statTiles.fixtures.short.tiles[0]).toEqual({ name: 'Runs', value: '2,140' });
    expect(statTilesProblems({ tiles: [{ name: 'n', value: '1', base: 'b' }] })).toEqual([]);
  });

  it('refuses a tile with an empty name or value and names the tile, so no dd is empty', () => {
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
    ).toEqual(['tiles[1].name: the text is empty', 'tiles[2].value: the text is empty']);
  });

  it('Q-13 accepts a tile with a verdict, and refuses a verdict with no words or no tone', () => {
    const tile = (verdict: object) =>
      ({ tiles: [{ name: 'n', value: '1', verdict }] }) as unknown as StatTilesProps;
    expect(statTilesProblems(tile({ label: 'Goal met', tone: 'pass' }))).toEqual([]);
    expect(statTilesProblems(tile({ label: ' ', tone: 'pass' }))).toEqual([
      'tiles[0].verdict.label: the text is empty',
    ]);
    expect(statTilesProblems(tile({ label: 'Goal met' }))).toEqual([
      'tiles[0].verdict.tone: the value is missing',
    ]);
  });
});
