import {
  boolean,
  defineContract,
  listOf,
  optional,
  shape,
  string,
  type InferGiven,
  type PropsOf,
} from '../schema.ts';
import { problemsOf } from '../given.ts';
import { emptyText } from '../problems.ts';

export const appNavEvents = ['chooseItem'] as const;

const items = [
  { label: 'Home', href: '#home', icon: 'home' },
  { label: 'Chats', href: '#chats', icon: 'chat_multiple', current: true },
  { label: 'Files', href: '#files', icon: 'folder' },
  { label: 'Settings', href: '#settings', icon: 'settings' },
];
const texts = { label: 'Pages', appName: 'Runs', menuLabel: 'List of pages' };

export const appNav = defineContract({
  name: 'AppNav',
  group: 'component',
  props: {
    label: string(),
    appName: optional(string()),
    menuLabel: string(),
    moreLabel: optional(string()),
    items: listOf(
      shape({
        label: string(),
        href: optional(string()),
        value: optional(string()),
        icon: optional(string()),
        count: optional(string()),
        current: optional(boolean()),
        group: optional(string()),
      }),
    ),
  },
  iconLabels: ['menuLabel'],
  fixtures: {
    default: { ...texts, items },
    noCurrent: { ...texts, items: items.map(({ label, href, icon }) => ({ label, href, icon })) },
    noIcons: {
      ...texts,
      items: items.map(({ label, href, current }) =>
        current === true ? { label, href, current } : { label, href },
      ),
    },
    counts: {
      ...texts,
      items: items.map((item, index) => {
        const count = ['', '3', '1 200'][index];
        return count ? { ...item, count } : item;
      }),
    },
    buttonItem: {
      ...texts,
      items: [...items, { label: 'New order', value: 'new-order', icon: 'add' }],
    },
    moreLabel: {
      ...texts,
      moreLabel: 'More',
      items: [
        { label: 'Home', href: '#home' },
        { label: 'Orders of all stores', href: '#orders', current: true },
        { label: 'Deliveries', href: '#deliveries' },
        { label: 'Returns', href: '#returns' },
        { label: 'Customers', href: '#customers' },
        { label: 'Reports', href: '#reports' },
        { label: 'Settings', href: '#settings' },
      ],
    },
    groups: {
      ...texts,
      items: [
        { label: 'All documents', href: '#all' },
        { label: 'Install the service', href: '#install', group: 'Guides' },
        { label: 'Run a backup', href: '#backup', group: 'Guides', current: true },
        { label: 'Use 1 database', href: '#database', group: 'Decisions' },
        { label: 'Keep the logs for 30 days', href: '#logs', group: 'Decisions' },
      ],
    },
    long: {
      ...texts,
      items: items.map((item) =>
        item.current === true
          ? { ...item, label: 'The weekly report of the open orders of each store' }
          : item,
      ),
    },
  },
});

export type AppNavProps = PropsOf<typeof appNav>;

type Given = InferGiven<typeof appNav.props>;
export type AppNavItem = Given['items'][number];
type InGroup = { group?: string | undefined };
export type AppNavGroup<Entry extends InGroup = AppNavItem> = {
  label: string | undefined;
  items: Entry[];
};

export const appNavGroups = <Entry extends InGroup>(
  items: readonly Entry[],
): AppNavGroup<Entry>[] => {
  const groups: AppNavGroup<Entry>[] = [];
  for (const item of items) {
    const last = groups.at(-1);
    if (last && last.label === item.group) last.items.push(item);
    else groups.push({ label: item.group, items: [item] });
  }
  return groups;
};

const groupProblems = ({ items, moreLabel }: Given): string[] => {
  const labels = appNavGroups(items).map(({ label }) => label);
  const named = labels.filter((label) => label !== undefined);
  const twice = named.filter((label, index) => named.indexOf(label) !== index);
  return [
    ...[...new Set(twice)].map((label) => `items: the group "${label}" is in 2 places`),
    ...(labels.lastIndexOf(undefined) > 0
      ? ['items: an item with no group is after a group. Put it first']
      : []),
    ...(named.length > 0 && moreLabel !== undefined
      ? ['moreLabel: a list with groups has no button for more links']
      : []),
  ];
};

const itemProblems = ({ href, value, current }: AppNavItem): string[] => [
  ...((href === undefined) === (value === undefined)
    ? ['an item has a href or a value, and not both']
    : []),
  ...(value !== undefined && current === true
    ? ['current needs a href, because a button opens no page']
    : []),
];

const twice = (items: readonly AppNavItem[]): string[] => {
  const values = items.flatMap(({ value }) => value ?? []);
  return [...new Set(values.filter((value, index) => values.indexOf(value) !== index))];
};

export const appNavProblems = problemsOf(appNav.props, (props) => [
  ...emptyText(props, ['label', 'menuLabel']),
  ...(props.items.length === 0 ? ['items: the list is empty'] : []),
  ...props.items.flatMap((item, index) => emptyText(item, ['label'], `items[${String(index)}].`)),
  ...props.items.flatMap((item, index) =>
    itemProblems(item).map((text) => `items[${String(index)}]: ${text}`),
  ),
  ...twice(props.items).map((value) => `items: 2 items have the value "${value}"`),
  ...(props.items.filter(({ current }) => current === true).length > 1
    ? ['items: more than 1 item is current']
    : []),
  ...groupProblems(props),
]);

const controlOf = ({ href, value, current }: AppNavItem) =>
  value === undefined
    ? {
        tag: 'a' as const,
        attributes: {
          href,
          'data-part': 'link',
          'aria-current': current === true ? ('page' as const) : undefined,
        },
      }
    : {
        tag: 'button' as const,
        attributes: { type: 'button' as const, 'data-part': 'link', 'data-value': value },
      };

export const appNavItems = (items: readonly AppNavItem[]) =>
  items.map((item) => {
    const { label, icon, count, group } = item;
    return { ...controlOf(item), label, icon, count, group };
  });

export type AppNavEntry = ReturnType<typeof appNavItems>[number];

export const appNavTwin = ({ tag, attributes }: AppNavEntry) =>
  tag === 'a' ? { ...attributes, 'aria-current': undefined } : attributes;
