import { describe, expect, it } from 'vitest';
import { components, partEnd, partEndProblems } from '../index.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

const { fixtures } = partEnd;
const { default: all } = fixtures;
const label = all.label;

describe('DS-1 PartEnd: the links at the end of a part', () => {
  it('has the 4 props and the 3 fixtures of the spec', () => {
    expect(Object.keys(partEnd.props)).toEqual(['label', 'previous', 'next', 'source']);
    expect(Object.keys(fixtures)).toEqual(['default', 'first', 'last']);
    expect(components).toContain(partEnd);
  });

  it('has the texts of the spec, and no problem in a fixture', () => {
    expect(all.label).toBe('After: Set up');
    expect([all.previous?.label, all.next?.label, all.source?.label]).toEqual([
      'Previous: Start',
      'Next: Use it',
      'View source',
    ]);
    expect(Object.keys(fixtures.first ?? {})).toEqual(['label', 'next', 'source']);
    expect(Object.keys(fixtures.last ?? {})).toEqual(['label', 'previous', 'source']);
    for (const fixture of Object.values(fixtures)) expect(partEndProblems(fixture)).toEqual([]);
  });

  it('refuses an empty name of the nav', () => {
    expect(partEndProblems({ ...all, label: ' ' })).toEqual(['label: the text is empty']);
  });

  it.each([
    ['previous', 'href'],
    ['previous', 'label'],
    ['next', 'href'],
    ['next', 'label'],
    ['source', 'href'],
    ['source', 'label'],
    ['source', 'externalHint'],
  ] as const)('refuses a %s with an empty %s', (link, field) => {
    expect(partEndProblems({ ...all, [link]: { ...all[link], [field]: ' ' } })).toEqual([
      `${link}.${field}: the text is empty`,
    ]);
  });

  it('refuses a PartEnd with none of the 3 Links, and takes one with 1 Link', () => {
    const problem = 'previous, next, source: the PartEnd needs 1 Link or more';
    expect(partEndProblems({ label })).toEqual([problem]);
    expect(partEndProblems({ label, next: undefined })).toEqual([problem]);
    for (const link of ['previous', 'next', 'source'] as const)
      expect(partEndProblems({ label, [link]: all[link] })).toEqual([]);
  });

  checkFixtures([partEnd]);
  checkVocabulary([partEnd]);
});
