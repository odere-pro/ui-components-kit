import { describe, expect, it } from 'vitest';
import { progressBar, progressBarProblems } from './index.ts';

describe('W22-3 ProgressBar: the props that the build refuses', () => {
  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(progressBar.fixtures))
      expect(progressBarProblems(fixture)).toEqual([]);
  });

  it('refuses a max of 0 or below 0, with the prop name', () => {
    const base = { value: 1, label: 'Read', text: '1' };
    expect(progressBarProblems({ ...base, max: 0 })).toEqual(['max: 0 is not above 0']);
    expect(progressBarProblems({ ...base, max: -2 })).toEqual(['max: -2 is not above 0']);
  });

  it('refuses a value of NaN, an empty label and an empty value text', () => {
    expect(progressBarProblems({ value: Number.NaN, label: ' ', text: '' })).toEqual([
      'label: the text is empty',
      'text: the text is empty',
      'value: a bar with a known end needs a number',
    ]);
  });

  it('needs a value, unless the end of the work is not known', () => {
    const base = { label: 'Read', text: 'Reading' };
    expect(progressBarProblems(base)).toEqual(['value: a bar with a known end needs a number']);
    expect(progressBarProblems({ ...base, indeterminate: true })).toEqual([]);
    expect(progressBarProblems({ ...base, indeterminate: true, value: 3 })).toEqual([]);
  });

  it('refuses a bar with no known end that follows the scroll', () => {
    const props = { label: 'Read', text: '0%', template: '{percent}%', indeterminate: true };
    expect(progressBarProblems(props)).toEqual([
      'indeterminate: a bar that follows the scroll has a known end',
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

  it('refuses a detailStart with no detailTemplate, because no script would write it', () => {
    const props = { value: 0, label: 'Read', text: '0%', detailStart: 'Start' };
    expect(progressBarProblems(props)).toEqual(['detailStart: it needs a detailTemplate']);
    expect(progressBarProblems({ ...props, detailTemplate: 'Part {part}' })).toEqual([]);
  });

  it('accepts a detailStart with no known end, because the detail follows the page and not the bar', () => {
    const texts = { detailTemplate: 'Part {part}', detailStart: 'Start' };
    const props = { label: 'Read', text: 'Reading', indeterminate: true, ...texts };
    expect(progressBarProblems(props)).toEqual([]);
    expect(progressBarProblems({ ...props, detailTemplate: undefined })).toEqual([
      'detailStart: it needs a detailTemplate',
    ]);
  });
});
