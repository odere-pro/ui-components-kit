import { describe, expect, it } from 'vitest';
import { components, tabs, tabsEvents, tabsForm, tabsProblems } from '../index.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

const { fixtures } = tabs;
const label = 'Views';
const facts = { label: 'Facts', value: 'facts', panel: 'facts' };
const stock = { label: 'Stock', value: 'stock', panel: 'stock' };
const team = { label: 'Team', value: 'team', href: '#team' };

describe('DS-1 Tabs: views of the same rank', () => {
  it('has the 4 props, the 2 events and the 5 fixtures of the spec', () => {
    expect(Object.keys(tabs.props)).toEqual([
      'label',
      'items',
      'current',
      'closeHint',
      'closeLabel',
    ]);
    expect(tabsEvents).toEqual(['chooseTab', 'closeTab']);
    expect(Object.keys(fixtures)).toEqual(['default', 'links', 'closable', 'counts', 'many']);
    expect(components).toContain(tabs);
  });

  it('gives each fixture the items of the spec', () => {
    const closable = (name: 'closable' | 'many') =>
      fixtures[name]?.items.filter((item) => item.closable === true);
    expect(Object.values(fixtures).map(({ items }) => items.length)).toEqual([3, 3, 4, 3, 12]);
    expect(closable('closable')).toHaveLength(3);
    expect(closable('many')).toHaveLength(12);
    for (const fixture of Object.values(fixtures)) expect(tabsProblems(fixture)).toEqual([]);
  });

  it('takes an empty list, because the user can close each tab', () => {
    expect(tabsProblems({ label, items: [] })).toEqual([]);
    expect(tabsForm({ label, items: [] }, 'a').tabs).toEqual([]);
  });

  it('shows the first item when the page names no current one', () => {
    const stops = (current?: string) =>
      tabsForm({ label, items: [facts, stock], ...(current ? { current } : {}) }, 'a').tabs.map(
        ({ stop }) => stop,
      );
    expect(stops()).toEqual([0, -1]);
    expect(stops('stock')).toEqual([-1, 0]);
  });

  it.each([
    ['an empty label', { label: ' ', items: [facts] }, ['label: the text is empty']],
    [
      'an empty text of an item',
      { label, items: [{ ...facts, label: '' }] },
      ['items[0].label: the text is empty'],
    ],
    [
      'the same value 2 times',
      { label, items: [facts, { ...stock, value: 'facts' }] },
      ['items: 2 items have the value "facts"'],
    ],
    [
      'the same panel 2 times',
      { label, items: [facts, { ...stock, panel: 'facts' }] },
      ['items: 2 items have the panel "facts"'],
    ],
    [
      'a current that is no item',
      { label, items: [facts], current: 'stock' },
      ['current: no item has the value "stock"'],
    ],
    [
      'a current with an empty list',
      { label, items: [], current: 'stock' },
      ['current: no item has the value "stock"'],
    ],
    [
      'the 2 forms in 1 list',
      { label, items: [facts, team] },
      ['items: each item has a panel, or each item has a href'],
    ],
    [
      'an item with no panel and no href',
      { label, items: [{ label: 'Facts', value: 'facts' }] },
      ['items[0]: an item needs a panel or a href'],
    ],
    [
      'closable with a href',
      { label, items: [{ ...team, closable: true }], closeHint: 'Press Delete to close' },
      ['items[0]: an item with a href cannot be closable'],
    ],
    [
      'closable with no closeHint',
      { label, items: [{ ...facts, closable: true }] },
      ['items[0]: a closable item needs closeHint'],
    ],
  ])('refuses %s', (_, props, problems) => {
    expect(tabsProblems(props)).toEqual(problems);
  });

  it('refuses an item with a panel and a href', () => {
    expect(tabsProblems({ label, items: [{ ...facts, href: '#facts' }] })).toContain(
      'items[0]: an item has a panel or a href, not both',
    );
  });

  checkFixtures([tabs]);
  checkVocabulary([tabs]);
});
