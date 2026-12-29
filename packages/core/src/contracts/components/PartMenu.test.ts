import { describe, expect, it } from 'vitest';
import { components, partMenu, partMenuProblems } from '../index.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

const { fixtures } = partMenu;
const base = fixtures.default;
const problemsWith = (items: unknown) =>
  partMenuProblems({ ...base, items } as Parameters<typeof partMenuProblems>[0]);

describe('DS-1 PartMenu: the sections of 1 part', () => {
  it('has the 3 props and the 2 fixtures of the spec', () => {
    expect(Object.keys(partMenu.props)).toEqual(['label', 'navLabel', 'items']);
    expect(Object.keys(fixtures)).toEqual(['default', 'levels']);
    expect(components).toContain(partMenu);
  });

  it('has 3 items, and 2 headings in the second item of levels, with no problem', () => {
    expect(base.items).toHaveLength(3);
    expect(fixtures.levels?.items.map(({ items }) => items?.length)).toEqual([
      undefined,
      2,
      undefined,
    ]);
    for (const fixture of Object.values(fixtures)) expect(partMenuProblems(fixture)).toEqual([]);
  });

  it.each(['label', 'navLabel'])('refuses an empty %s', (name) => {
    expect(partMenuProblems({ ...base, [name]: ' ' })).toEqual([`${name}: the text is empty`]);
  });

  it('refuses an empty list, and takes an empty inner list as no list', () => {
    expect(problemsWith([])).toEqual(['items: the list has no section']);
    expect(problemsWith([{ id: 'count', label: 'Count', items: [] }])).toEqual([]);
  });

  it.each(['', 'the count', '#count'])('refuses the id "%s" in each level', (id) => {
    const problem = `items: the id "${id}" is not the id of an element`;
    expect(problemsWith([{ id, label: 'Count' }])).toEqual([problem]);
    expect(
      problemsWith([{ id: 'stock', label: 'Stock', items: [{ id, label: 'Count' }] }]),
    ).toEqual([problem]);
  });

  it('refuses an empty label in the inner list, and an id that is there 2 times', () => {
    expect(
      problemsWith([{ id: 'stock', label: 'Stock', items: [{ id: 'count', label: ' ' }] }]),
    ).toEqual(['items: the label of "count" is empty']);
    expect(
      problemsWith([{ id: 'stock', label: 'Stock', items: [{ id: 'stock', label: 'Count' }] }]),
    ).toEqual(['items: 2 sections have the id "stock"']);
  });

  it('refuses a third level', () => {
    const third = [{ id: 'shelf', label: 'Shelf' }];
    const items = [
      { id: 'stock', label: 'Stock', items: [{ id: 'count', label: 'Count', items: third }] },
    ];
    expect(problemsWith(items)).toEqual(['items: "count" has a third level']);
  });

  checkFixtures([partMenu]);
  checkVocabulary([partMenu]);
});
