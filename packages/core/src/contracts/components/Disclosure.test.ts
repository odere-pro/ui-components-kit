import { describe, expect, it } from 'vitest';
import { components, disclosure, disclosureProblems } from '../index.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

describe('DS-1 Disclosure: a label that opens 1 block', () => {
  it('has the 2 props and the 3 fixtures of the spec', () => {
    expect(Object.keys(disclosure.props)).toEqual(['label', 'open']);
    expect(disclosure.fixtures.default).toEqual({ label: 'How the total is counted' });
    expect(disclosure.fixtures.open).toEqual({ ...disclosure.fixtures.default, open: true });
    expect(disclosure.fixtures.long?.label).toHaveLength(90);
    expect(components).toContain(disclosure);
  });

  it('has no problem for each fixture, and refuses an empty label', () => {
    for (const fixture of Object.values(disclosure.fixtures))
      expect(disclosureProblems(fixture)).toEqual([]);
    expect(disclosureProblems({ label: ' ' })).toEqual(['label: the text is empty']);
  });

  checkFixtures([disclosure]);
  checkVocabulary([disclosure]);
});
