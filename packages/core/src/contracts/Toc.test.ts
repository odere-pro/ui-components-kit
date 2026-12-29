import { describe, expect, it } from 'vitest';
import { toc, tocProblems, tocText } from './index.ts';

const tocBase = toc.fixtures.default ?? { part: '', label: '', items: [] };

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
