import { describe, expect, it } from 'vitest';
import { slider, sliderProblems, sliderText } from '../index.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

const base = { label: 'Orders', name: 'orders', value: 20 };

describe('K-4 Slider: a value on a scale', () => {
  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(slider.fixtures))
      expect(sliderProblems(fixture)).toEqual([]);
  });

  it('refuses an empty label, an empty name and no value', () => {
    expect(sliderProblems({ label: ' ', name: '', value: 1 })).toEqual([
      'label: the text is empty',
      'name: the text is empty',
    ]);
    expect(sliderProblems({ label: 'Orders', name: 'orders' })).toHaveLength(1);
  });

  it('refuses a value that the browser would change, so the first text is right', () => {
    expect(sliderProblems({ ...base, value: 101 })).toEqual(['value: 101 is not from 0 to 100']);
    expect(sliderProblems({ ...base, min: 21 })).toEqual(['value: 20 is not from 21 to 100']);
    expect(sliderProblems({ ...base, value: 2.5 })).toEqual([
      'value: 2.5 is not on a step of 1 from 0',
    ]);
    expect(sliderProblems({ ...base, min: 1, step: 5 })).toEqual([
      'value: 20 is not on a step of 5 from 1',
    ]);
    expect(sliderProblems({ ...base, min: -10, value: -10 })).toEqual([]);
  });

  it('takes each step of a scale with a decimal part', () => {
    for (const value of [0, 0.1, 0.2, 0.3, 0.6, 0.7, 0.9, 1])
      expect(sliderProblems({ ...base, value, max: 1, step: 0.1 })).toEqual([]);
  });

  it('refuses a scale with no length, a bad step and a number with no end', () => {
    expect(sliderProblems({ ...base, min: 5, max: 5 })).toEqual([
      'max: 5 is not more than the min 5',
    ]);
    for (const step of [0, -1])
      expect(sliderProblems({ ...base, step })).toEqual([`step: ${step} is not a number above 0`]);
    expect(sliderProblems({ ...base, max: Infinity })).toEqual(['max: Infinity has no end']);
  });

  it('writes the value alone, or in the place of {value}', () => {
    expect(sliderText(0.5)).toBe('0.5');
    expect(sliderText('25', '{value}% of the orders')).toBe('25% of the orders');
    expect(sliderText('$&', '{value} left')).toBe('$& left');
    expect(sliderProblems({ ...base, valueLabel: 'orders' })).toEqual([
      'valueLabel: the text has no {value} for the number',
    ]);
  });

  checkFixtures([slider]);
  checkVocabulary([slider]);
});
