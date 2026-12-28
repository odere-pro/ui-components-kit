import { describe, expect, it } from 'vitest';
import { components, pager, pagerEvents, pagerForm, pagerProblems } from '../index.ts';
import { checkFixtures, checkVocabulary } from '../../test/contract-checks.ts';

const { fixtures } = pager;
const texts = {
  label: 'Pages of the orders',
  pageLabel: 'Page {page}',
  previousLabel: 'Previous',
  nextLabel: 'Next',
};
const formOf = (props: object) => pagerForm({ ...texts, page: 2, pages: 3, ...props });

describe('DS-1 Pager: the pages of a long list', () => {
  it('has the 12 props, the 2 events and the 5 fixtures of the spec', () => {
    expect(Object.keys(pager.props)).toEqual([
      'label',
      'page',
      'pages',
      'pageLabel',
      'previousLabel',
      'nextLabel',
      'range',
      'href',
      'sizes',
      'size',
      'sizeLabel',
      'loading',
    ]);
    expect(pagerEvents).toEqual(['changePage', 'changeSize']);
    expect(Object.keys(fixtures)).toEqual(['default', 'first', 'onePage', 'links', 'loading']);
    expect(components).toContain(pager);
    for (const fixture of Object.values(fixtures)) expect(pagerProblems(fixture)).toEqual([]);
  });

  it.each([
    [{ label: ' ' }, 'label: the text is empty'],
    [{ range: '' }, undefined],
    [{ page: 1.5 }, 'page: 1.5 is not a whole number'],
    [{ page: 9 }, undefined],
    [{ pages: 0 }, 'pages: 0 is not a whole number of 1 or more'],
    [{ pages: 2.5 }, 'pages: 2.5 is not a whole number of 1 or more'],
    [{ pageLabel: 'Page' }, 'pageLabel: the text has no {page}'],
    [{ href: '/orders' }, 'href: the text has no {page}'],
    [{ sizes: [50] }, 'sizes: the choice of the rows needs sizeLabel'],
    [{ sizes: [50, 0], sizeLabel: 'Rows' }, 'sizes: 0 is not a whole number of 1 or more'],
    [{ sizes: [50, 50], sizeLabel: 'Rows' }, 'sizes: the number 50 is in the list 2 times'],
    [{ sizes: [50], sizeLabel: 'Rows', size: 20 }, 'size: 20 is not in sizes'],
    [{ size: 20 }, 'size: 20 is not in sizes'],
  ])('checks %j', (props, problem) => {
    expect(pagerProblems({ ...texts, page: 2, pages: 3, ...props })).toEqual(
      problem === undefined ? [] : [problem],
    );
  });
});

describe('Pager: the form that the 3 libraries write', () => {
  const pagesOf = (props: object) => {
    const { pages } = formOf(props);
    if (!pages) throw new Error('no pages');
    return pages;
  };

  it('gives Buttons with their page, and the current one', () => {
    const { tag, previous, next, items } = pagesOf({});
    expect(tag).toBe('button');
    expect(previous.attributes).toEqual({
      'data-part': 'previous',
      type: 'button',
      'data-page': 1,
    });
    expect(next.attributes['data-page']).toBe(3);
    expect(items[1]).toMatchObject({
      text: '2',
      control: { attributes: { 'aria-label': 'Page 2', 'aria-current': 'page', 'data-page': 2 } },
    });
  });

  it('gives each item its own key, also the 2 gaps', () => {
    const { items } = pagesOf({ page: 5, pages: 12 });
    const keys = items.map(({ key }) => key);
    expect(keys).toEqual(['1', 'gap-start', '4', '5', '6', 'gap-end', '12']);
    expect(pagesOf({ page: 1, pages: 12 }).items.map(({ key }) => key)).toContain('gap-end');
    expect(pagesOf({ page: 12, pages: 12 }).items.map(({ key }) => key)).toContain('gap-start');
  });

  it('stops "Previous" on the first page and "Next" on the last one, with no native disabled', () => {
    const first = pagesOf({ page: 1 });
    expect(first.previous.attributes).toMatchObject({ 'aria-disabled': 'true' });
    expect(first.next.attributes).not.toHaveProperty('aria-disabled');
    expect(pagesOf({ page: 9 }).next.attributes).toMatchObject({ 'aria-disabled': 'true' });
    expect(first.previous.stop).toBeUndefined();
  });

  it('gives links with an address, and none to a disabled one', () => {
    const { tag, previous, next, items } = pagesOf({ page: 1, href: '/orders/{page}?at={page}' });
    expect(tag).toBe('a');
    expect(next.attributes).toMatchObject({ href: '/orders/2?at=2' });
    expect(next.attributes).not.toHaveProperty('type');
    expect(previous).toEqual({
      stop: 0,
      attributes: { 'data-part': 'previous', role: 'link', 'aria-disabled': 'true' },
    });
    expect(items[0]?.control?.attributes).toMatchObject({
      href: '/orders/1?at=1',
      'aria-current': 'page',
    });
  });

  it('stops each control while the page loads', () => {
    const { root, pages, size } = formOf({ loading: true, sizes: [50, 100], sizeLabel: 'Rows' });
    expect(root).toMatchObject({ 'aria-busy': 'true' });
    const controls = [pages?.previous, pages?.next, ...(pages?.items ?? []).map((i) => i.control)];
    for (const control of controls)
      expect(control?.attributes).toMatchObject({ 'aria-disabled': 'true' });
    expect(size?.attributes).toEqual({ 'data-size': 50, 'aria-disabled': 'true' });
  });

  it('has no pages for 1 page, and no size with no sizes', () => {
    const { root, pages, size } = formOf({ page: 1, pages: 1 });
    expect([pages, size]).toEqual([undefined, undefined]);
    expect(root).not.toHaveProperty('aria-busy');
  });
});

checkFixtures([pager]);
checkVocabulary([pager]);
