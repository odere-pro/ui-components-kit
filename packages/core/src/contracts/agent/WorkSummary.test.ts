import { describe, expect, it } from 'vitest';
import { workSummary, workSummaryItems, workSummaryProblems } from './WorkSummary.ts';

const fixtures = workSummary.fixtures;

describe('W24-6 WorkSummary items and problems', () => {
  it('gives the run time first (A-5), then the 3 counts, each in place of {count}', () => {
    expect(workSummaryItems(fixtures.default)).toEqual([
      '1 min 20 s',
      '6 files read',
      '2 files changed',
      '3 commands',
    ]);
  });

  it('writes a count of 0 as 0', () => {
    expect(workSummaryItems(fixtures.empty).slice(1)).toEqual([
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

  it('refuses an empty label', () => {
    expect(workSummaryProblems({ ...fixtures.default, label: ' ' })).toEqual([
      'label: the text is empty',
    ]);
  });

  it('needs no label, because the line of counts is the name of the control (A-5)', () => {
    expect(workSummary.props.label).toMatchObject({ type: 'string', optional: true });
    expect(fixtures.empty).not.toHaveProperty('label');
    expect(workSummaryProblems(fixtures.empty)).toEqual([]);
  });

  it('refuses a count that is not a whole number of 0 or more', () => {
    expect(workSummaryProblems({ ...fixtures.default, filesRead: -1, commands: 2.5 })).toEqual([
      'filesRead: the count is not a whole number of 0 or more',
      'commands: the count is not a whole number of 0 or more',
    ]);
  });
});
