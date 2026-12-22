import { describe, expect, it } from 'vitest';
import { figure, figureProblems } from './index.ts';

describe('W22-2 Figure: alt with a picture, no alt check with a drawing', () => {
  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(figure.fixtures))
      expect(figureProblems(fixture)).toEqual([]);
  });

  it('refuses a picture from src with no alt (Figure Q-8)', () => {
    expect(figureProblems({ src: 'a.png' })).toEqual([
      'alt: a picture from src needs alt text, or "" for a decorative picture',
    ]);
  });

  it('accepts an empty alt for a decorative picture (Figure Q-5)', () => {
    expect(figureProblems({ src: 'a.png', alt: '' })).toEqual([]);
  });

  it('accepts a drawing in the slot with no alt (Figure Q-4)', () => {
    expect(figureProblems({ caption: 'Figure 3: the 3 steps.' })).toEqual([]);
  });

  it('refuses an empty caption, because it would name the figure with nothing', () => {
    expect(figureProblems({ src: 'a.png', alt: 'A', caption: ' ' })).toEqual([
      'caption: the caption is empty; leave it out for no caption',
    ]);
  });

  it('makes alt optional', () => {
    expect(figure.props.alt).toEqual({ type: 'string', optional: true });
  });
});
