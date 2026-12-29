import { defineContract, listOf, optional, shape, string, type PropsOf } from '../schema.ts';
import { problemsOf } from '../given.ts';
import { emptyText, linkListProblems } from '../problems.ts';

const entry = { id: string(), label: string(), number: optional(string()) };

const texts = { label: 'On this page', navLabel: 'On this page: Start' };

export const partMenu = defineContract({
  name: 'PartMenu',
  group: 'component',
  props: {
    label: string(),
    navLabel: string(),
    items: listOf(shape({ ...entry, items: optional(listOf(shape(entry))) })),
  },
  fixtures: {
    default: {
      ...texts,
      items: [
        { id: 'count', label: 'Count the stock' },
        { id: 'order', label: 'Order goods' },
        { id: 'check', label: 'Check a delivery' },
      ],
    },
    levels: {
      ...texts,
      items: [
        { id: 'count', label: 'Count the stock', number: '1.1' },
        {
          id: 'order',
          label: 'Order goods',
          number: '1.2',
          items: [
            { id: 'order-week', label: 'The order of the week' },
            { id: 'order-today', label: 'An order for today' },
          ],
        },
        { id: 'check', label: 'Check a delivery', number: '1.3' },
      ],
    },
  },
});

export type PartMenuProps = PropsOf<typeof partMenu>;

export const partMenuProblems = problemsOf(partMenu.props, (props) => {
  const inner = props.items.flatMap(({ items = [] }) => items);
  return [
    ...emptyText(props, ['label', 'navLabel']),
    ...linkListProblems(
      'items',
      'section',
      props.items.flatMap(({ items = [], ...item }) => [item, ...items]),
    ),
    ...inner.filter((item) => 'items' in item).map(({ id }) => `items: "${id}" has a third level`),
  ];
});
