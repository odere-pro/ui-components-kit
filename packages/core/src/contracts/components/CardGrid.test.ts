import { describe, expect, it } from 'vitest';
import { cardGrid, cardGridProblems, cardText, components } from '../index.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

const { fixtures } = cardGrid;
const card = { value: 'sales', label: 'Sales' };
const texts = ['earlierLabel', 'laterLabel', 'removeLabel', 'movedText', 'removedText'] as const;

describe('DS-1 CardGrid: an even grid of cards', () => {
  it('has the 8 props and the 5 fixtures of the spec', () => {
    expect(Object.keys(cardGrid.props)).toEqual(['label', 'items', 'arrange', ...texts]);
    expect(Object.keys(fixtures)).toEqual(['default', 'wide', 'arrange', 'one', 'long']);
    expect(fixtures.default.items).toHaveLength(5);
    expect(fixtures.wide.items.map((item) => 'wide' in item)).toEqual([
      false,
      false,
      true,
      false,
      false,
    ]);
    expect(components).toContain(cardGrid);
  });

  it('has no problem for each fixture, and for a grid with no card', () => {
    for (const fixture of Object.values(fixtures)) expect(cardGridProblems(fixture)).toEqual([]);
    expect(cardGridProblems({ label: 'Overview', items: [] })).toEqual([]);
  });

  it('refuses an empty label, and an item with an empty value or label', () => {
    expect(cardGridProblems({ label: ' ', items: [card] })).toEqual(['label: the text is empty']);
    expect(cardGridProblems({ label: 'Overview', items: [{ value: '', label: ' ' }] })).toEqual([
      'items[0].value: the text is empty',
      'items[0].label: the text is empty',
    ]);
  });

  it('refuses 2 items with the same value', () => {
    expect(cardGridProblems({ label: 'Overview', items: [card, card, card] })).toEqual([
      'items: 2 cards have the value "sales"',
    ]);
  });

  it.each(texts)('refuses arrange with no %s, or with no {card} in it', (name) => {
    const problem = `${name}: arrange needs this text, with {card} in it`;
    expect(cardGridProblems({ ...fixtures.arrange, [name]: undefined })).toEqual([problem]);
    expect(cardGridProblems({ ...fixtures.arrange, [name]: 'Move' })).toEqual([problem]);
    expect(cardGridProblems({ ...fixtures.default, [name]: 'Move' })).toEqual([]);
  });

  it('puts the name of a card in a text as it is', () => {
    expect(cardText('Move {card} later', '$& and $1')).toBe('Move $& and $1 later');
  });

  checkFixtures([cardGrid]);
  checkVocabulary([cardGrid]);
});
