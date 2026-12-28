import { describe, expect, it } from 'vitest';
import { part, partProblems } from './Part.ts';

describe('Q-10 the number in the title of a Part', () => {
  it('takes showNumber', () => {
    expect(partProblems({ ...part.fixtures.default, showNumber: true })).toEqual([]);
  });

  it('refuses an empty number', () => {
    expect(partProblems({ ...part.fixtures.default, number: ' ' })).toEqual([
      'number: the text is empty',
    ]);
  });
});
