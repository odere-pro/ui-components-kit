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
        href: string(),
        icon: optional(string()),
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
export type AppNavGroup = { label: string | undefined; items: AppNavItem[] };

export const appNavGroups = (items: readonly AppNavItem[]): AppNavGroup[] => {
  const groups: AppNavGroup[] = [];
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

export const appNavProblems = problemsOf(appNav.props, (props) => [
  ...emptyText(props, ['label', 'menuLabel']),
  ...(props.items.length === 0 ? ['items: the list is empty'] : []),
  ...props.items.flatMap((item, index) =>
    emptyText(item, ['label', 'href'], `items[${String(index)}].`),
  ),
  ...(props.items.filter(({ current }) => current === true).length > 1
    ? ['items: more than 1 item is current']
    : []),
  ...groupProblems(props),
]);
