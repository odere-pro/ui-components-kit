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

  it('Q-9 refuses openLabel with no caption or no closeLabel', () => {
    const caption = 'Figure 3: the 3 steps.';
    const openLabel = 'Open large';
    expect(figureProblems({ caption, openLabel, closeLabel: 'Close' })).toEqual([]);
    expect(figureProblems({ caption, closeLabel: 'Close' })).toEqual([]);
    expect(figureProblems({ openLabel, closeLabel: 'Close' })).toEqual([
      'caption: a Figure with openLabel needs a caption, the name of its window',
    ]);
    expect(figureProblems({ caption, openLabel })).toEqual([
      'closeLabel: a Figure with openLabel needs the label of the button that closes the window',
    ]);
  });

  it('Q-10 refuses a wide drawing with no caption', () => {
    expect(figureProblems({ caption: 'Figure 3: the 3 steps.', wide: true })).toEqual([]);
    expect(figureProblems({ wide: false })).toEqual([]);
    expect(figureProblems({ wide: true })).toEqual([
      'caption: a wide Figure needs a caption, the name of its scroll box',
    ]);
  });

  it('makes alt optional, and gives a meaning to an empty alt', () => {
    expect(figure.props.alt).toEqual({
      type: 'string',
      optional: true,
      emptyMeans: 'a decorative picture',
    });
  });
});
