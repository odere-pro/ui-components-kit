import { describe, expect, it } from 'vitest';
import { list, listProblems } from '../index.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

describe('List: bullets, numbers or the box of a task', () => {
  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(list.fixtures)) expect(listProblems(fixture)).toEqual([]);
  });

  it('draws items from a slot, so it needs no prop', () => {
    expect(listProblems({})).toEqual([]);
    expect(listProblems({ items: [] })).toEqual([]);
  });

  it('refuses an item with no text, also on the second level', () => {
    expect(listProblems({ items: [{ text: 'A', items: [{ text: ' ' }] }] })).toEqual([
      'items[0].items[0].text: the text is empty',
    ]);
  });

  it.each([-1, 1.5, Number.POSITIVE_INFINITY])('refuses the first number %s', (start) => {
    expect(listProblems({ items: [{ text: 'A' }], numbered: true, start })).toEqual([
      `start: ${start} is not a whole number from 0`,
    ]);
  });

  it('starts at 0 when the writer wants it', () => {
    expect(listProblems({ items: [{ text: 'A' }], numbered: true, start: 0 })).toEqual([]);
  });

  it('needs the 2 words of a task, also on the second level', () => {
    const words = [
      'doneLabel: a task needs a word for its state',
      'openLabel: a task needs a word for its state',
    ];
    expect(listProblems({ items: [{ text: 'A', checked: false }] })).toEqual(words);
    expect(listProblems({ items: [{ text: 'A', items: [{ text: 'B', checked: true }] }] })).toEqual(
      words,
    );
    expect(listProblems({ items: [{ text: 'A', checked: true }], doneLabel: 'Done' })).toEqual([
      words[1],
    ]);
  });

  checkFixtures([list]);
  checkVocabulary([list]);
});
