import {
  boolean,
  defineContract,
  listOf,
  number,
  optional,
  string,
  type GivenOf,
  type PropsOf,
} from '../schema.ts';
import { problemsOf } from '../given.ts';
import { pagerItems, shownPage } from '../pager-items.ts';

export const pagerEvents = ['changePage', 'changeSize'] as const;

const texts = {
  label: 'Pages of the orders',
  pageLabel: 'Page {page}',
  previousLabel: 'Previous',
  nextLabel: 'Next',
};
const sizes = { sizes: [50, 100, 200], size: 100, sizeLabel: 'Rows on each page' };
const orders = { ...texts, page: 5, pages: 12, range: '401 to 500 of 1,140', ...sizes };

export const pager = defineContract({
  name: 'Pager',
  group: 'component',
  props: {
    label: string(),
    page: number(),
    pages: number(),
    pageLabel: string(),
    previousLabel: string(),
    nextLabel: string(),
    range: optional(string()),
    href: optional(string()),
    sizes: optional(listOf(number())),
    size: optional(number()),
    sizeLabel: optional(string()),
    loading: optional(boolean()),
  },
  fixtures: {
    default: orders,
    first: { ...texts, page: 1, pages: 3, range: '1 to 50 of 124' },
    onePage: { ...texts, page: 1, pages: 1, range: '1 to 24 of 24', ...sizes },
    links: { ...texts, page: 2, pages: 4, range: '51 to 100 of 180', href: '?page={page}' },
    loading: { ...orders, loading: true },
  },
});

export type PagerProps = PropsOf<typeof pager>;
type Given = GivenOf<typeof pager>;

const PLACE = '{page}';

const isCount = (value: number): boolean => Number.isInteger(value) && value >= 1;

const placeProblems = (name: string, text: string | undefined): string[] =>
  text === undefined || text.trim() === '' || text.includes(PLACE)
    ? []
    : [`${name}: the text has no ${PLACE}`];

const sizeProblems = ({ sizes: list = [], size, sizeLabel }: Given): string[] => [
  ...(list.length > 0 && sizeLabel === undefined
    ? ['sizes: the choice of the rows needs sizeLabel']
    : []),
  ...list
    .filter((value) => !isCount(value))
    .map((value) => `sizes: ${String(value)} is not a whole number of 1 or more`),
  ...[...new Set(list.filter((value, index) => list.indexOf(value) !== index))].map(
    (value) => `sizes: the number ${String(value)} is in the list 2 times`,
  ),
  ...(size !== undefined && !list.includes(size) ? [`size: ${String(size)} is not in sizes`] : []),
];

export const pagerProblems = problemsOf(pager.props, (props) => [
  ...(Number.isInteger(props.page) ? [] : [`page: ${String(props.page)} is not a whole number`]),
  ...(isCount(props.pages)
    ? []
    : [`pages: ${String(props.pages)} is not a whole number of 1 or more`]),
  ...placeProblems('pageLabel', props.pageLabel),
  ...placeProblems('href', props.href),
  ...sizeProblems(props),
]);

type Shown = { [Name in keyof Given]: Given[Name] | undefined } & Pick<
  Given,
  'label' | 'page' | 'pages' | 'pageLabel'
>;

export type PagerControl = {
  readonly stop: 0 | undefined;
  readonly attributes: Readonly<Record<string, string | number>>;
};

export type PagerEntry = {
  readonly key: string;
  readonly text: string;
  readonly control: PagerControl | undefined;
};

const withPage = (text: string, page: number): string => text.replaceAll(PLACE, String(page));

export const pagerForm = ({
  label,
  page,
  pages,
  pageLabel,
  href,
  sizes: list,
  size,
  loading,
}: Omit<Shown, 'previousLabel' | 'nextLabel' | 'range' | 'sizeLabel'>) => {
  const current = shownPage(page, pages);
  const held = { 'aria-disabled': 'true' } as const;

  const controlOf = (part: string, to: number, more: Record<string, string> = {}): PagerControl => {
    const isOff = loading === true || to < 1 || to > pages;
    const isLink = href !== undefined;
    const isKnown = part === 'number' || !isOff;
    return {
      stop: isLink && isOff ? 0 : undefined,
      attributes: {
        'data-part': part,
        ...(isLink
          ? isOff
            ? { role: 'link' }
            : { href: withPage(href, to) }
          : { type: 'button' }),
        ...more,
        ...(isKnown ? { 'data-page': to } : {}),
        ...(isOff ? held : {}),
      },
    };
  };

  const items = pagerItems(current, pages).map((item, index): PagerEntry => {
    if (item === 'gap')
      return {
        key: index === 1 ? 'gap-start' : 'gap-end',
        text: '…',
        control: undefined,
      };
    const name = { 'aria-label': withPage(pageLabel, item) };
    return {
      key: String(item),
      text: String(item),
      control: controlOf('number', item, {
        ...name,
        ...(item === current ? { 'aria-current': 'page' } : {}),
      }),
    };
  });

  const shownSize = size ?? list?.[0];
  return {
    root: {
      'data-part': 'root',
      'data-ui-pager': '',
      'aria-label': label,
      ...(loading === true ? { 'aria-busy': 'true' as const } : {}),
    },
    pages:
      pages > 1
        ? {
            tag: href === undefined ? ('button' as const) : ('a' as const),
            previous: controlOf('previous', current - 1),
            items,
            next: controlOf('next', current + 1),
          }
        : undefined,
    size:
      list === undefined || shownSize === undefined
        ? undefined
        : {
            value: shownSize,
            options: list,
            attributes: { 'data-size': shownSize, ...(loading === true ? held : {}) },
          },
  };
};
