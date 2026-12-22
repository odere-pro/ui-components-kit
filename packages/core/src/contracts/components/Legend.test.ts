import { describe, expect, it } from 'vitest';
import { legend, legendKeys, legendProblems } from './Legend.ts';

describe('W22-L1 Legend keys and problems', () => {
  it('has the 9 keys of the spec, in order, and no key done', () => {
    expect([...legendKeys]).toEqual([
      's1',
      's2',
      's3',
      's4',
      's5',
      's6',
      'context',
      'measured',
      'target',
    ]);
  });

  it('finds no problem in each fixture', () => {
    for (const fixture of Object.values(legend.fixtures))
      expect(legendProblems(fixture)).toEqual([]);
  });

  it('refuses an empty list, an empty label and a label used 2 times', () => {
    expect(legendProblems({ items: [] })).toEqual(['items: the Legend has no key']);
    expect(legendProblems({ items: [{ key: 's1', label: ' ' }] })).toEqual([
      'items[0].label: the label is empty',
    ]);
    expect(
      legendProblems({
        items: [
          { key: 's1', label: 'Fetch' },
          { key: 's2', label: 'Fetch' },
        ],
      }),
    ).toEqual(['items[1].label: another key has the label "Fetch"']);
  });
});
