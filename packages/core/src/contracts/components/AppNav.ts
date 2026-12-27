import {
  boolean,
  defineContract,
  listOf,
  optional,
  shape,
  string,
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

export const appNavProblems = problemsOf(appNav.props, (props) => [
  ...emptyText(props, ['label', 'menuLabel']),
  ...(props.items.length === 0 ? ['items: the list is empty'] : []),
  ...props.items.flatMap((item, index) =>
    emptyText(item, ['label', 'href'], `items[${String(index)}].`),
  ),
  ...(props.items.filter(({ current }) => current === true).length > 1
    ? ['items: more than 1 item is current']
    : []),
]);
