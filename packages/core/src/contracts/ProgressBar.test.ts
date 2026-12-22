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
      'label: the label is empty',
      'text: the value text is empty',
      'value: NaN is not a number',
    ]);
  });

  it('accepts a value out of range, because the component keeps it in range', () => {
    expect(progressBarProblems({ value: 140, label: 'Read', text: '100%' })).toEqual([]);
  });
});
