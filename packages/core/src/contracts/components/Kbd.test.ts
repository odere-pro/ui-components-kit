import { describe, expect, it } from 'vitest';
import { components, kbd, kbdProblems } from '../index.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

const keys = ['Ctrl', 'K'];
const oneLabel = 'macKeys: label and macLabel come together';

describe('DS-1 Kbd: the keys of a shortcut', () => {
  it('has the 5 props and the 4 fixtures of the spec', () => {
    expect(Object.keys(kbd.props)).toEqual(['keys', 'label', 'macKeys', 'macLabel', 'joinText']);
    expect(Object.keys(kbd.fixtures)).toEqual(['default', 'mac', 'oneKey', 'sequence']);
    expect(components).toContain(kbd);
  });

  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(kbd.fixtures)) expect(kbdProblems(fixture)).toEqual([]);
  });

  it('refuses an empty list of keys', () => {
    expect(kbdProblems({ keys: [] })).toEqual(['keys: the list is empty']);
  });

  it('refuses an empty key in keys and in macKeys', () => {
    expect(kbdProblems({ keys: ['Ctrl', ' '] })).toEqual(['keys[1]: the text is empty']);
    expect(kbdProblems({ keys, macKeys: [''] })).toEqual(['macKeys[0]: the text is empty']);
  });

  it('refuses macKeys with only 1 of label and macLabel', () => {
    const macKeys = ['⌘', 'K'];
    expect(kbdProblems({ keys, macKeys, label: 'Control K' })).toEqual([oneLabel]);
    expect(kbdProblems({ keys, macKeys, macLabel: 'Command K' })).toEqual([oneLabel]);
    expect(kbdProblems({ keys, macKeys, label: 'Control K', macLabel: ' ' })).toEqual([oneLabel]);
  });

  it('takes macKeys with both labels or with no label', () => {
    expect(kbdProblems({ keys, macKeys: ['⌘', 'K'] })).toEqual([]);
  });

  checkFixtures([kbd]);
  checkVocabulary([kbd]);
});
