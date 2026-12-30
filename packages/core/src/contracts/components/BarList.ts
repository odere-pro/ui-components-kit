import {
  boolean,
  defineContract,
  listOf,
  mayBeEmpty,
  number,
  oneOf,
  optional,
  shape,
  string,
  type GivenOf,
  type PropsOf,
} from '../schema.ts';
import { tones } from '../Badge.types.ts';
import { problemsOf } from '../given.ts';
import { finiteProblems } from '../problems.ts';

const stores = [
  { label: 'Stockholm', value: 1240, text: '1,240', href: '#stockholm' },
  { label: 'Malmö', value: 820, text: '820', href: '#malmo' },
  { label: 'Uppsala', value: 610, text: '610', href: '#uppsala' },
  { label: 'Lund', value: 305, text: '305', href: '#lund' },
  { label: 'Kiruna', value: 40, text: '40', href: '#kiruna' },
];

export const barList = defineContract({
  name: 'BarList',
  group: 'component',
  props: {
    title: string(),
    titleHidden: optional(boolean()),
    rows: mayBeEmpty(
      listOf(
        shape({
          label: string(),
          value: number(),
          text: string(),
          href: optional(string()),
          limit: optional(number()),
          note: optional(string()),
          tone: optional(oneOf(tones)),
        }),
      ),
      'only the title shows',
    ),
    max: optional(number()),
    marked: optional(number()),
    markedLabel: optional(string()),
    total: optional(shape({ label: string(), text: string() })),
    compact: optional(boolean()),
  },
  fixtures: {
    default: { title: 'Orders for each store', rows: stores },
    titleHidden: { title: 'Orders for each store', titleHidden: true, rows: stores },
    limits: {
      title: 'Boxes on the shelves of each store',
      rows: [
        { label: 'Stockholm', value: 820, text: '820 of 1,000', limit: 1000 },
        { label: 'Uppsala', value: 600, text: '600 of 600', limit: 600 },
        {
          label: 'Malmö',
          value: 1040,
          text: '1,040 of 1,000',
          limit: 1000,
          note: 'Over by 40',
          tone: 'fail',
        },
        { label: 'Lund', value: 75, text: '75, no limit' },
      ],
    },
    marked: { title: 'Orders for each store', rows: stores, marked: 1, markedLabel: 'Your store' },
    total: {
      title: 'Orders for each store',
      rows: stores,
      total: { label: 'All stores', text: '3,015' },
    },
    compact: {
      title: 'Orders for each store',
      rows: stores.map(({ label, value, text }) => ({ label, value, text })),
      total: { label: 'All stores', text: '3,015' },
      compact: true,
    },
    edges: {
      title: 'Change of the stock of each store',
      rows: [
        { label: 'Lund', value: 0, text: '0' },
        { label: 'Lund', value: -40, text: '-40' },
        { label: 'Uppsala', value: 3, text: '3' },
      ],
    },
    long: {
      title: 'Boxes on the shelves of each store and of each warehouse that sends to it',
      rows: [
        {
          label: 'The store at the central station in Stockholm, with its warehouse',
          value: 1040,
          text: '1,040 of 1,000 boxes',
          href: '#central-station',
          limit: 1000,
          note: 'Over by 40 boxes',
          tone: 'fail',
        },
        {
          label: 'Warehouse-for-all-stores-of-the-north-and-the-islands',
          value: 910,
          text: '910 of 1,000 boxes',
          href: '#north',
          limit: 1000,
          note: 'Almost full',
          tone: 'warn',
        },
        { label: 'Lund', value: 75, text: '75 of 600 boxes', limit: 600 },
      ],
    },
  },
});

export type BarListProps = PropsOf<typeof barList>;

type Given = GivenOf<typeof barList>;

const fullProblems = <K extends string>(
  props: Readonly<Record<K, number>>,
  key: K,
  path = '',
): string[] =>
  Number.isFinite(props[key]) && props[key] <= 0
    ? [`${path}${key}: the value of a full bar is more than 0`]
    : finiteProblems(props, [key], path);

const markedProblems = ({ rows, marked, markedLabel }: Given, hasLimits: boolean): string[] => {
  if (marked === undefined)
    return markedLabel === undefined ? [] : ['markedLabel: no row is marked'];
  if (hasLimits) return ['marked: a list with limits marks no row'];
  if (!Number.isInteger(marked) || marked < 0 || marked >= rows.length)
    return [`marked: no row has the index ${marked}`];
  return markedLabel === undefined
    ? ['marked: a marked row needs a markedLabel, because a screen reader does not see the seal']
    : [];
};

export const barListProblems = problemsOf(barList.props, (props) => {
  const { rows, max } = props;
  const hasLimits = rows.some(({ limit }) => limit !== undefined);
  return [
    ...rows.flatMap(({ value, limit, note, tone }, i) => [
      ...finiteProblems({ value }, ['value'], `rows[${i}].`),
      ...(limit === undefined ? [] : fullProblems({ limit }, 'limit', `rows[${i}].`)),
      ...(tone !== undefined && note === undefined ? [`rows[${i}].tone: a tone needs a note`] : []),
    ]),
    ...(max === undefined ? [] : fullProblems({ max }, 'max')),
    ...(max !== undefined && hasLimits ? ['max: a row has a limit, so max has no use'] : []),
    ...markedProblems(props, hasLimits),
  ];
});
