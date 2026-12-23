import { describe, expect, it } from 'vitest';
import { progressBar, progressBarProblems } from './index.ts';

describe('W22-3 ProgressBar: the props that the build refuses', () => {
  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(progressBar.fixtures))
      expect(progressBarProblems(fixture)).toEqual([]);
  });

  it('refuses a max of 0, below 0 or NaN, with the prop name', () => {
    const base = { value: 1, label: 'Read', text: '1' };
    expect(progressBarProblems({ ...base, max: 0 })).toEqual(['max: 0 is not above 0']);
    expect(progressBarProblems({ ...base, max: -2 })).toEqual(['max: -2 is not above 0']);
    expect(progressBarProblems({ ...base, max: Number.NaN })).toEqual(['max: NaN is not above 0']);
  });

  it('refuses a value of NaN, an empty label and an empty value text', () => {
    expect(progressBarProblems({ value: Number.NaN, label: ' ', text: '' })).toEqual([
      'label: the text is empty',
      'text: the text is empty',
      'value: NaN is not a number',
    ]);
  });

  it('refuses a detail with no words, and accepts a bar with no detail', () => {
    const base = { value: 1, label: 'Read', text: '1%' };
    expect(progressBarProblems({ ...base, detail: ' ' })).toEqual(['detail: the text is empty']);
    expect(progressBarProblems(base)).toEqual([]);
  });

  it('refuses a detail template with no words or with no detail to start from', () => {
    const base = { value: 1, label: 'Read', text: '1%', template: '{percent}%' };
    expect(progressBarProblems({ ...base, detail: 'Part 1 of 9', detailTemplate: '' })).toEqual([
      'detailTemplate: the text is empty',
    ]);
    expect(progressBarProblems({ ...base, detailTemplate: 'Part {part} of {total}' })).toEqual([
      'detailTemplate: there is no detail to show before the script runs',
    ]);
  });

  it('has the looks plain and dotted, and plain is the look with no variant', () => {
    expect(progressBar.props.variant).toEqual({
      type: 'enum',
      values: ['plain', 'dotted'],
      fallback: 'plain',
      optional: true,
    });
  });

  it('accepts a value out of range, because the component keeps it in range', () => {
    expect(progressBarProblems({ value: 140, label: 'Read', text: '100%' })).toEqual([]);
  });
});
