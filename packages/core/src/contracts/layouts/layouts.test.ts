import { describe, expect, it } from 'vitest';
import { layouts } from '../index.ts';
import { docLayout } from './DocLayout.ts';
import { frame } from './Frame.ts';
import { part } from './Part.ts';
import { section } from './Section.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

const layoutContracts = [docLayout, frame, part, section] as const;
const layoutNames = ['DocLayout', 'Frame', 'Part', 'Section'];

describe('C-2c contracts of the 4 layouts', () => {
  it('has one contract for each of the 4 names', () => {
    expect(layoutContracts.map((c) => c.name).sort()).toEqual([...layoutNames].sort());
    expect(layoutContracts.every((c) => c.group === 'layout')).toBe(true);
  });

  it('puts the 4 contracts in the list of layouts', () => {
    expect(layouts).toHaveLength(4);
    for (const layout of layoutContracts) expect(layouts).toContain(layout);
  });

  describe('fixtures', () => {
    checkFixtures(layoutContracts);
  });

  describe('vocabulary', () => {
    checkVocabulary(layoutContracts);
  });
});
