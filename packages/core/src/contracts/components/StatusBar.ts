import {
  boolean,
  defineContract,
  listOf,
  oneOf,
  optional,
  shape,
  string,
  type GivenOf,
  type PropsOf,
} from '../schema.ts';
import { tones } from '../Badge.types.ts';
import { problemsOf } from '../given.ts';
import { keyShortcuts } from '../key-shortcuts.ts';

export const statusBarEvents = ['chooseItem'] as const;

export const statusTones = [...tones, 'working'] as const;

const label = 'State of the app';
const quiet = { label: 'Nothing runs' };
const server = { label: 'Server runs', href: '/server' };
const log = { label: 'Log', value: 'log' };
const version = { label: 'Version 2.4', end: true };

export const statusBar = defineContract({
  name: 'StatusBar',
  group: 'component',
  props: {
    label: string(),
    items: listOf(
      shape({
        label: string(),
        href: optional(string()),
        value: optional(string()),
        expanded: optional(boolean()),
        tone: optional(oneOf(statusTones)),
        end: optional(boolean()),
        title: optional(string()),
        keys: optional(listOf(string())),
        macKeys: optional(listOf(string())),
      }),
    ),
    announce: optional(string()),
  },
  fixtures: {
    default: { label, items: [quiet, server, log, version] },
    fault: {
      label,
      items: [quiet, { ...server, label: 'Server stopped', tone: 'fail' }, log, version],
    },
    opened: { label, items: [quiet, server, { ...log, expanded: true }, version] },
    working: {
      label,
      items: [{ label: 'Import: 40 of 120 files' }],
      announce: 'Import started',
    },
    atWork: {
      label,
      items: [{ label: 'Import runs', tone: 'working' }, server, log, version],
    },
    keys: {
      label,
      items: [
        { ...quiet, title: 'The last import ended at 09:40' },
        { ...server, title: 'Open the page of the server' },
        {
          ...log,
          title: 'Show the log of today',
          keys: ['Ctrl', 'J'],
          macKeys: ['⌘', 'J'],
        },
        version,
      ],
    },
    long: {
      label,
      items: [
        { label: 'Import: 40 of 120 files of the store in Malmö' },
        { label: 'The server of the online store runs', href: '/server', tone: 'pass' },
        { label: 'The prices of 3 stores are older than 1 day', href: '/prices', tone: 'warn' },
        { label: 'The sync with the warehouse stopped', href: '/sync', tone: 'fail' },
        { label: 'Show the log of each import of this week', value: 'log' },
        { label: 'Show the 12 orders that wait for a delivery', value: 'orders', expanded: false },
        { label: 'Version 2.4 of the app for the stores in the south', end: true },
      ],
    },
  },
});

export type StatusBarProps = PropsOf<typeof statusBar>;

type Item = GivenOf<typeof statusBar>['items'][number];

const itemProblems = ({ href, value, expanded, keys, macKeys }: Item): string[] => [
  ...(href !== undefined && value !== undefined ? ['an item has a href or a value, not both'] : []),
  ...(expanded !== undefined && value === undefined ? ['expanded needs a value'] : []),
  ...(keys !== undefined && href === undefined && value === undefined
    ? ['keys need a href or a value, because a text starts nothing']
    : []),
  ...(macKeys !== undefined && keys === undefined ? ['macKeys need keys'] : []),
];

const twice = (items: readonly Item[]): string[] => {
  const values = items.flatMap(({ value }) => value ?? []);
  return [...new Set(values.filter((value, index) => values.indexOf(value) !== index))];
};

export const statusBarProblems = problemsOf(statusBar.props, ({ items }) => [
  ...items.flatMap((item, index) =>
    itemProblems(item).map((text) => `items[${String(index)}]: ${text}`),
  ),
  ...twice(items).map((value) => `items: 2 items have the value "${value}"`),
]);

const keySetsOf = ({ keys, macKeys }: Item) => {
  if (keys === undefined) return [];
  if (macKeys === undefined) return [{ signs: keys, mac: undefined }];
  return [
    { signs: keys, mac: 'false' as const },
    { signs: macKeys, mac: 'true' as const },
  ];
};

const controlOf = ({ href, value, expanded, title, keys, macKeys }: Item) => {
  const hints = { title, 'aria-keyshortcuts': keyShortcuts(keys, macKeys) };
  if (href !== undefined) return { tag: 'a', attributes: { href, ...hints } } as const;
  if (value === undefined) return { tag: 'span', attributes: { title } } as const;
  const isOpen = expanded === true ? ('true' as const) : ('false' as const);
  return {
    tag: 'button',
    attributes: {
      type: 'button' as const,
      'data-value': value,
      'aria-expanded': expanded === undefined ? undefined : isOpen,
      ...hints,
    },
  } as const;
};

export const statusBarItems = (items: readonly Item[]) => {
  const firstAtEnd = items.findIndex(({ end }) => end === true);
  return items.map((item, index) => {
    const tone = item.tone === 'neutral' ? undefined : item.tone;
    return {
      label: item.label,
      cutTitle: item.title === undefined ? item.label : undefined,
      keySets: keySetsOf(item),
      hasMark: tone !== undefined,
      root: {
        'data-part': 'item',
        'data-tone': tone,
        'data-end': index === firstAtEnd ? '' : undefined,
      },
      ...controlOf(item),
    };
  });
};
