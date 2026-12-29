import {
  boolean,
  defineContract,
  listOf,
  optional,
  shape,
  string,
  mayBeEmpty,
  type PropsOf,
} from '../schema.ts';
import { problemsOf } from '../given.ts';

const texts = {
  earlierLabel: 'Move {card} earlier',
  laterLabel: 'Move {card} later',
  removeLabel: 'Remove {card}',
  movedText: '{card} is now {place} of {total}',
  removedText: '{card} is removed',
};

const cards = [
  { value: 'sales', label: 'Sales of the day' },
  { value: 'orders', label: 'Open orders' },
  { value: 'stock', label: 'Low stock' },
  { value: 'stores', label: 'Stores' },
  { value: 'returns', label: 'Returns' },
];

const withWide = cards.map((card) => (card.value === 'stock' ? { ...card, wide: true } : card));

export const cardGridEvents = ['moveCard', 'removeCard'] as const;

export const cardGrid = defineContract({
  name: 'CardGrid',
  group: 'component',
  props: {
    label: string(),
    items: mayBeEmpty(
      listOf(shape({ value: string(), label: string(), wide: optional(boolean()) })),
      'The grid has no card',
    ),
    arrange: optional(boolean()),
    earlierLabel: optional(string()),
    laterLabel: optional(string()),
    removeLabel: optional(string()),
    movedText: optional(string()),
    removedText: optional(string()),
  },
  fixtures: {
    default: { label: 'Overview', items: cards },
    wide: { label: 'Overview', items: withWide },
    arrange: { label: 'Overview', items: withWide, arrange: true, ...texts },
    one: { label: 'Overview', items: cards.slice(0, 1), arrange: true, ...texts },
    long: {
      label: 'Overview',
      items: [
        { value: 'sales', label: 'The sales of each store in the south of Sweden' },
        { value: 'orders', label: 'The orders that wait for more than 2 days' },
        { value: 'stock', label: 'The products that a store must order this week' },
      ],
      arrange: true,
      ...texts,
    },
  },
});

export type CardGridProps = PropsOf<typeof cardGrid>;
export type CardGridItem = CardGridProps['items'][number];

const textNames = [
  'earlierLabel',
  'laterLabel',
  'removeLabel',
  'movedText',
  'removedText',
] as const;

export const cardGridProblems = problemsOf(cardGrid.props, (props) => {
  const values = props.items.map(({ value }) => value);
  const twice = new Set(values.filter((value, i) => values.indexOf(value) !== i));
  return [
    ...[...twice].map((value) => `items: 2 cards have the value "${value}"`),
    ...(props.arrange === true
      ? textNames
          .filter((name) => props[name]?.includes('{card}') !== true)
          .map((name) => `${name}: arrange needs this text, with {card} in it`)
      : []),
  ];
});

export const cardText = (text: string | undefined, card: string): string =>
  (text ?? '').replaceAll('{card}', () => card);
