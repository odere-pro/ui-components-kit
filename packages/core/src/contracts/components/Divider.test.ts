import { describe, expect, it } from 'vitest';
import { components, divider } from '../index.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

describe('Divider: a line between 2 topics', () => {
  it('has no prop, so there is 1 look', () => {
    expect(components).toContain(divider);
    expect(Object.keys(divider.props)).toEqual([]);
  });

  checkFixtures([divider]);
  checkVocabulary([divider]);
});
