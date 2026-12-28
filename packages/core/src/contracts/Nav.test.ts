import { describe, expect, it } from 'vitest';
import { partNav, partNavProblems, toc, tocProblems, tocText } from './index.ts';

const tocBase = toc.fixtures.default ?? { part: '', label: '', items: [] };
const navBase = partNav.fixtures.default ?? { label: '', parts: [] };

describe('W23-2 Toc: the rules that the props type cannot hold', () => {
  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(toc.fixtures)) expect(tocProblems(fixture)).toEqual([]);
  });

  it('refuses an empty part or label, and a list with no section', () => {
    expect(tocProblems({ ...tocBase, part: ' ', label: '' })).toEqual([
      'part: the text is empty',
      'label: the text is empty',
    ]);
    expect(tocProblems({ ...tocBase, items: [] })).toEqual(['items: the list has no section']);
  });

  it('refuses an id that is empty, shared or not a fragment, and an empty label', () => {
    const items = [
      { id: 'install', label: 'Install' },
      { id: 'install', label: 'Again' },
      { id: '#steps', label: 'Steps' },
      { id: 'first steps', label: '' },
    ];
    expect(tocProblems({ ...tocBase, items })).toEqual([
      'items: 2 sections have the id "install"',
      'items: the id "#steps" is not the id of an element',
      'items: the id "first steps" is not the id of an element',
      'items: the label of "first steps" is empty',
    ]);
  });
});

describe('Q-5 Toc: the text of a link', () => {
  it('starts with the number of the section and 1 space', () => {
    expect(tocText({ label: 'Install', number: '1.1' })).toBe('1.1 Install');
    expect(tocText({ label: 'Install' })).toBe('Install');
  });
});

describe('W23-3 PartNav: the rules that the props type cannot hold', () => {
  it('has no counter prop: the counter shows the part number only (owner, PartNav Q-2 A)', () => {
    expect(Object.keys(partNav.props)).toEqual(['label', 'parts']);
  });

  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(partNav.fixtures))
      expect(partNavProblems(fixture)).toEqual([]);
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
