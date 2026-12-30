import { describe, expect, it } from 'vitest';
import { partNav, partNavProblems } from './index.ts';

const navBase = partNav.fixtures.default ?? { label: '', parts: [] };

describe('W23-3 PartNav: the rules that the props type cannot hold', () => {
  it('has no counter prop: the counter shows the part number only (owner, PartNav Q-2 A)', () => {
    expect(Object.keys(partNav.props)).toEqual(['label', 'parts']);
  });

  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(partNav.fixtures))
      expect(partNavProblems(fixture)).toEqual([]);
  });

  it('takes a reading time for some parts, and an empty one is no time', () => {
    const parts = [
      { id: 'start', number: '1', label: 'Start', time: '4 min' },
      { id: 'use', number: '2', label: 'Use it', time: '' },
      { id: 'more', number: '3', label: 'More' },
    ];
    expect(partNavProblems({ ...navBase, parts })).toEqual([]);
  });

  it('refuses an empty label and a list with no part', () => {
    expect(partNavProblems({ ...navBase, label: '' })).toEqual(['label: the text is empty']);
    expect(partNavProblems({ ...navBase, parts: [] })).toEqual(['parts: the list has no part']);
  });

  it('refuses a shared id, a bad id, an empty label and a number that is not the place', () => {
    const parts = [
      { id: 'start', number: '1', label: 'Start' },
      { id: 'start', number: '1', label: 'Again' },
      { id: 'use it', number: '03', label: '' },
    ];
    expect(partNavProblems({ ...navBase, parts })).toEqual([
      'parts: 2 parts have the id "start"',
      'parts: the id "use it" is not the id of an element',
      'parts: the label of "use it" is empty',
      'parts: the number of "start" is "1", not its place "2" in the list',
      'parts: the number of "use it" is "03", not its place "3" in the list',
    ]);
  });
});
