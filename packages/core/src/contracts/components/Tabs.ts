import {
  boolean,
  defineContract,
  listOf,
  mayBeEmpty,
  optional,
  shape,
  string,
  type GivenOf,
  type PropsOf,
} from '../schema.ts';
import { problemsOf } from '../given.ts';

export const tabsEvents = ['chooseTab', 'closeTab'] as const;

const facts = { value: 'facts', label: 'Facts', panel: 'product-facts' };
const stock = { value: 'stock', label: 'Stock', panel: 'product-stock' };
const history = { value: 'history', label: 'History', panel: 'product-history' };

const files = [
  { value: 'orders', label: 'Orders', panel: 'file-orders', icon: 'home' },
  { value: 'prices', label: 'Prices', panel: 'file-prices', icon: 'document', closable: true },
  { value: 'stores', label: 'Stores', panel: 'file-stores', icon: 'folder', closable: true },
  { value: 'returns', label: 'Returns', panel: 'file-returns', icon: 'document', closable: true },
];

const months = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];
const closeHint = 'Press Delete to close';

export const tabs = defineContract({
  name: 'Tabs',
  group: 'component',
  props: {
    label: string(),
    items: mayBeEmpty(
      listOf(
        shape({
          label: string(),
          value: string(),
          panel: optional(string()),
          href: optional(string()),
          icon: optional(string()),
          count: optional(string()),
          closable: optional(boolean()),
        }),
      ),
      'the user closed each tab',
    ),
    current: optional(string()),
    closeHint: optional(string()),
    closeLabel: optional(string()),
  },
  fixtures: {
    default: { label: 'Views of the product', items: [facts, stock, history] },
    links: {
      label: 'Pages of the settings',
      items: [
        { value: 'store', label: 'Store', href: '#store' },
        { value: 'team', label: 'Team', href: '#team' },
        { value: 'delivery', label: 'Delivery', href: '#delivery' },
      ],
      current: 'team',
    },
    closable: {
      label: 'Open files',
      items: files,
      current: 'prices',
      closeHint,
      closeLabel: 'Close the file',
    },
    counts: {
      label: 'Views of the product',
      items: [facts, { ...stock, count: '3' }, history],
      current: 'stock',
    },
    many: {
      label: 'Open reports',
      items: months.map((month) => ({
        value: month.toLowerCase(),
        label: `Orders of each store in ${month}`,
        panel: `report-${month.toLowerCase()}`,
        closable: true,
      })),
      current: 'march',
      closeHint,
    },
  },
});

export type TabsProps = PropsOf<typeof tabs>;

type Item = GivenOf<typeof tabs>['items'][number];

const repeated = (items: readonly Item[], name: 'value' | 'panel'): string[] => {
  const values = items.flatMap((item) => item[name] ?? []);
  return [...new Set(values.filter((value, index) => values.indexOf(value) !== index))].map(
    (value) => `items: 2 items have the ${name} "${value}"`,
  );
};

const itemProblems = ({ panel, href, closable }: Item, hasHint: boolean): string[] => {
  if (panel !== undefined && href !== undefined) return ['an item has a panel or a href, not both'];
  if (panel === undefined && href === undefined) return ['an item needs a panel or a href'];
  if (closable !== true) return [];
  if (href !== undefined) return ['an item with a href cannot be closable'];
  return hasHint ? [] : ['a closable item needs closeHint'];
};

export const tabsProblems = problemsOf(tabs.props, ({ items, current, closeHint: hint }) => [
  ...items.flatMap((item, index) =>
    itemProblems(item, hint !== undefined).map((text) => `items[${String(index)}]: ${text}`),
  ),
  ...(items.some(({ href }) => href !== undefined) && items.some(({ panel }) => panel !== undefined)
    ? ['items: each item has a panel, or each item has a href']
    : []),
  ...repeated(items, 'value'),
  ...repeated(items, 'panel'),
  ...(current !== undefined && !items.some(({ value }) => value === current)
    ? [`current: no item has the value "${current}"`]
    : []),
]);

type Shown = Pick<GivenOf<typeof tabs>, 'label' | 'items'> & { current?: string | undefined };

const tabAttributes = (item: Item, id: string, isCurrent: boolean) => ({
  'data-part': 'tab',
  ...(item.href === undefined
    ? {
        type: 'button' as const,
        role: 'tab' as const,
        id,
        'aria-selected': isCurrent ? ('true' as const) : ('false' as const),
        'aria-controls': item.panel,
      }
    : { href: item.href, ...(isCurrent ? { 'aria-current': 'page' as const } : {}) }),
  'data-value': item.value,
});

export const tabsForm = ({ label, items, current }: Shown, id: string) => {
  const hasLinks = items.some(({ href }) => href !== undefined);
  const hint = items.some(({ closable }) => closable === true) ? `${id}-hint` : undefined;
  const shown = current ?? items[0]?.value;
  return {
    hint,
    tags: hasLinks
      ? ({ root: 'nav', row: 'ul', item: 'li', tab: 'a' } as const)
      : ({ root: 'div', row: 'div', item: 'div', tab: 'button' } as const),
    root: {
      'data-part': 'root',
      'data-ui-tabs': '',
      'data-current': current,
      ...(hasLinks ? { 'aria-label': label } : {}),
    },
    row: {
      'data-part': 'row',
      ...(hasLinks
        ? { role: 'list' as const }
        : { role: 'tablist' as const, 'aria-label': label, hidden: true }),
    },
    item: { 'data-part': 'item', ...(hasLinks ? {} : { role: 'presentation' as const }) },
    tabs: items.map((item, index) => {
      const isCurrent = item.value === shown;
      const keys = { 'aria-keyshortcuts': 'Delete', 'aria-describedby': hint };
      return {
        stop: hasLinks ? undefined : isCurrent ? (0 as const) : (-1 as const),
        attributes: {
          ...tabAttributes(item, `${id}-${String(index)}`, isCurrent),
          ...(item.closable === true ? keys : {}),
        },
      };
    }),
  };
};
