import { describe, expect, it } from 'vitest';
import { textArea, textAreaProblems } from '../index.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

const base = { label: 'Reason', name: 'reason' };

describe('K-4 TextArea: a text of more than 1 line', () => {
  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(textArea.fixtures))
      expect(textAreaProblems(fixture)).toEqual([]);
  });

  it('refuses an empty label and an empty name', () => {
    expect(textAreaProblems({ label: ' ', name: '' })).toEqual([
      'label: the text is empty',
      'name: the text is empty',
    ]);
  });

  it('refuses 1 row, because a Field has 1 row, and a part of a row', () => {
    for (const rows of [1, 0, -2, 2.5])
      expect(textAreaProblems({ ...base, rows })).toEqual([
        `rows: ${String(rows)} is not a whole number of 2 or more`,
      ]);
    expect(textAreaProblems({ ...base, rows: 2 })).toEqual([]);
  });

  checkFixtures([textArea]);
  checkVocabulary([textArea]);
});
