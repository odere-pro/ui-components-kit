import { describe, expect, it } from 'vitest';
import { breadcrumbs, breadcrumbsProblems, components } from '../index.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

const label = 'Path';
const current = { label: 'Opening hours' };

describe('DS-1 Breadcrumbs: the path to a page', () => {
  it('has the 2 props and the 3 fixtures of the spec', () => {
    expect(Object.keys(breadcrumbs.props)).toEqual(['label', 'items', 'inBar']);
    expect(Object.keys(breadcrumbs.fixtures)).toEqual(['default', 'inBar', 'onlyCurrent', 'long']);
    expect(breadcrumbs.fixtures.default.items.map((item) => item.label)).toEqual([
      'Stores',
      'Malmö',
      'Opening hours',
    ]);
    expect(breadcrumbs.fixtures.long.items).toHaveLength(5);
    expect(components).toContain(breadcrumbs);
  });

  it('has no problem for each fixture', () => {
    for (const fixture of Object.values(breadcrumbs.fixtures))
      expect(breadcrumbsProblems(fixture)).toEqual([]);
  });

  it('refuses an empty label and an empty list', () => {
    expect(breadcrumbsProblems({ label: ' ', items: [current] })).toEqual([
      'label: the text is empty',
    ]);
    expect(breadcrumbsProblems({ label, items: [] })).toEqual(['items: the list is empty']);
  });

  it('refuses an item with no label', () => {
    expect(
      breadcrumbsProblems({ label, items: [{ label: '', href: '/stores' }, current] }),
    ).toEqual(['items[0].label: the text is empty']);
  });

  it('refuses an item before the last one with no href, and takes a last one with an href', () => {
    const problem = 'items[0].href: each item before the last one needs an address';
    expect(breadcrumbsProblems({ label, items: [{ label: 'Stores' }, current] })).toEqual([
      problem,
    ]);
    expect(
      breadcrumbsProblems({ label, items: [{ label: 'Stores', href: ' ' }, current] }),
    ).toEqual([problem]);
    expect(breadcrumbsProblems({ label, items: [{ ...current, href: '/hours' }] })).toEqual([]);
  });

  it('takes 2 levels with the same label', () => {
    const items = [
      { label: 'Stores', href: '/stores' },
      { label: 'Stores', href: '/stores/all' },
      current,
    ];
    expect(breadcrumbsProblems({ label, items })).toEqual([]);
  });

  checkFixtures([breadcrumbs]);
  checkVocabulary([breadcrumbs]);
});
