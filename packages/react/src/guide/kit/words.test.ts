import { describe, expect, it } from 'vitest';
import { words, wordsOf, type WordId } from './words.ts';

describe('GK-4 the word list is short and plain', () => {
  it.each(words)('$term has 1 sentence of 24 words or less', ({ meaning }) => {
    expect(meaning).toMatch(/^[A-Z].*\.$/);
    expect(meaning.split(/\s+/).length).toBeLessThanOrEqual(24);
    expect(meaning.match(/\.(?=\s|$)/g) ?? []).toHaveLength(1);
  });

  it('has each id 1 time, and the words that the owner asked for', () => {
    const ids = words.map(({ id }) => id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ['seal', 'chip', 'aura', 'kicker', 'quiet-button', 'wash', 'mesh', 'toast'])
      expect(ids).toContain(id);
  });

  it('gives the words of a page in the order of the alphabet', () => {
    expect(wordsOf(['seal', 'chip', 'seal']).map(({ term }) => term)).toEqual(['Chip', 'Seal']);
    expect(wordsOf()).toHaveLength(words.length);
  });

  it('names a word that is not in the list', () => {
    expect(() => wordsOf(['glimmer' as WordId])).toThrow('Not in kit/words.ts: glimmer');
  });
});
