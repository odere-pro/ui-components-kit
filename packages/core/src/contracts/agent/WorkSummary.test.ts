import { describe, expect, it } from 'vitest';
import { workSummary, workSummaryItems, workSummaryProblems } from './WorkSummary.ts';

const fixtures = workSummary.fixtures;

describe('W24-6 WorkSummary items and problems', () => {
  it('gives the 4 items in the order of A-1, with each count in place of {count}', () => {
    expect(workSummaryItems(fixtures.default)).toEqual([
      '6 files read',
      '2 files changed',
      '3 commands',
      '1 min 20 s',
    ]);
  });

  it('writes a count of 0 as 0', () => {
    expect(workSummaryItems(fixtures.empty).slice(0, 3)).toEqual([
      '0 files read',
      '0 files changed',
      '0 commands',
    ]);
  });

  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(fixtures)) expect(workSummaryProblems(fixture)).toEqual([]);
  });

  it('refuses a text with no {count}, an empty text and an empty run time', () => {
    const texts = { ...fixtures.default.texts, filesRead: 'files read', commands: ' ' };
    expect(workSummaryProblems({ ...fixtures.default, texts, duration: '' })).toEqual([
      'duration: the text is empty',
      'texts.commands: the text is empty',
      'texts.filesRead: the text has no {count}',
      'texts.commands: the text has no {count}',
    ]);
  });

  it('refuses an empty label of the open button', () => {
    expect(workSummaryProblems({ ...fixtures.default, label: ' ' })).toEqual([
      'label: the text is empty',
    ]);
  });

  it('gives the open button a label in each fixture', () => {
    for (const fixture of Object.values(fixtures)) expect(fixture.label.trim()).not.toBe('');
  });

  it('refuses a count that is not a whole number of 0 or more', () => {
    expect(workSummaryProblems({ ...fixtures.default, filesRead: -1, commands: 2.5 })).toEqual([
      'filesRead: the count is not a whole number of 0 or more',
      'commands: the count is not a whole number of 0 or more',
    ]);
  });
});
