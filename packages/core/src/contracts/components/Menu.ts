import {
  boolean,
  defineContract,
  listOf,
  optional,
  shape,
  string,
  type GivenOf,
  type PropsOf,
} from '../schema.ts';
import { problemsOf } from '../given.ts';
import { emptyText } from '../problems.ts';

export const menuEvents = ['choose'] as const;

export const menuItem = shape({
  value: string(),
  label: string(),
  icon: optional(string()),
  disabled: optional(boolean()),
  divider: optional(boolean()),
  current: optional(boolean()),
  set: optional(string()),
});

const copy = { value: 'copy', label: 'Copy the link', icon: 'link' };
const remove = { value: 'delete', label: 'Delete the run', icon: 'delete' };
const items = [copy, { value: 'pin', label: 'Pin the run', icon: 'pin' }, remove];

export const menu = defineContract({
  name: 'Menu',
  group: 'component',
  iconLabels: ['label'],
  props: { label: string(), items: listOf(menuItem), iconAlone: optional(boolean()) },
  fixtures: {
    default: { label: 'More', items },
    disabled: { label: 'More', items: [copy, { ...remove, disabled: true }] },
    iconAlone: { label: 'More actions of the run', items, iconAlone: true },
    divider: { label: 'More', items: [...items.slice(0, 2), { ...remove, divider: true }] },
    current: {
      label: 'Order of the list',
      items: [
        { value: 'newest', label: 'Newest first', current: true },
        { value: 'store', label: 'By store' },
        { value: 'total', label: 'By total' },
      ],
    },
    sets: {
      label: 'View of the orders',
      items: [
        { value: 'newest', label: 'Newest first', set: 'Order', current: true },
        { value: 'total', label: 'By total', set: 'Order' },
        { value: 'all', label: 'All stores', set: 'Stores', divider: true },
        { value: 'own', label: 'Only your store', set: 'Stores', current: true },
        { value: 'copy', label: 'Copy the list', icon: 'copy', divider: true },
      ],
    },
    long: {
      label: 'More',
      items: [
        {
          value: 'report',
          label: 'Send the weekly report of each store to the team',
          icon: 'share_ios',
        },
        { value: 'stop', label: 'Stop', icon: 'stop' },
      ],
    },
  },
});

export type MenuProps = PropsOf<typeof menu>;

type Entries = GivenOf<typeof menu>['items'];

const setProblems = (entries: Entries): string[] => {
  const problems: string[] = [];
  for (const name of new Set(entries.map(({ set }) => set))) {
    const own = entries.filter(({ set }) => set === name);
    const isMany = own.filter(({ current }) => current === true).length > 1;
    if (name === undefined) {
      if (isMany) problems.push('items: a menu has 1 current entry');
      continue;
    }
    if (isMany) problems.push(`items: the set "${name}" has 1 current entry`);
    const start = entries.findIndex(({ set }) => set === name);
    if (entries.slice(start, start + own.length).some(({ set }) => set !== name))
      problems.push(`items: the entries of the set "${name}" are not next to each other`);
    if (own.slice(1).some(({ divider }) => divider === true))
      problems.push(`items: a line goes above the set "${name}", not into it`);
  }
  return problems;
};

export const menuProblems = problemsOf(menu.props, ({ label, items: entries }) => {
  const problems = emptyText({ label }, ['label']);
  if (entries.length < 2) problems.push('items: a menu has 2 entries or more');
  const seen = new Set<string>();
  entries.forEach((entry, index) => {
    problems.push(...emptyText(entry, ['value', 'label'], `items[${String(index)}].`));
    if (seen.has(entry.value)) problems.push(`items: 2 entries have the value "${entry.value}"`);
    seen.add(entry.value);
  });
  return [...problems, ...setProblems(entries)];
});
