import {
  boolean,
  defineContract,
  listOf,
  number,
  optional,
  shape,
  string,
  type PropsOf,
} from '../schema.ts';
import { problemsOf } from '../given.ts';

const item = { text: string(), checked: optional(boolean()) };

const orders = [
  { text: 'Count the open orders.' },
  { text: 'Send the late orders to the store.' },
  { text: 'Write the report.' },
];

export const list = defineContract({
  name: 'List',
  group: 'component',
  props: {
    items: optional(listOf(shape({ ...item, items: optional(listOf(shape(item))) }))),
    numbered: optional(boolean()),
    start: optional(number()),
    spread: optional(boolean()),
    doneLabel: optional(string()),
    openLabel: optional(string()),
  },
  fixtures: {
    default: { items: orders },
    numbered: { items: orders, numbered: true },
    start: { items: orders.slice(1), numbered: true, start: 4 },
    nested: {
      items: [
        {
          text: 'Open the store.',
          items: [{ text: 'Turn on the lights.' }, { text: 'Open the door.' }],
        },
        { text: 'Count the money.' },
      ],
    },
    tasks: {
      items: [
        { text: 'Count the money', checked: true },
        { text: 'Open the door', checked: false },
        { text: 'Turn on the lights', checked: false },
      ],
      doneLabel: 'Done',
      openLabel: 'Open',
    },
    spread: {
      items: [
        {
          text: 'The report counts the open orders of each store, and it starts at 8:00 each day.',
        },
        {
          text: 'The report of the week adds the late orders and the orders that a user cancelled.',
        },
      ],
      spread: true,
    },
    long: {
      items: Array.from({ length: 10 }, (_, i) => ({
        text:
          i === 9
            ? 'Read the file reports/2026/orders-of-each-store-with-the-late-orders-and-the-open-orders.csv and write the total of each store in the report of the week.'
            : `Step ${i + 1} of the report`,
      })),
      numbered: true,
    },
  },
});

export type ListProps = PropsOf<typeof list>;

export const listProblems = problemsOf(list.props, (props) => {
  const problems: string[] = [];
  const { items = [], start, doneLabel, openLabel } = props;
  if (start !== undefined && (!Number.isInteger(start) || start < 0))
    problems.push(`start: ${start} is not a whole number from 0`);
  const isTask = [...items, ...items.flatMap((one) => one.items ?? [])].some(
    ({ checked }) => checked !== undefined,
  );
  if (isTask && doneLabel === undefined)
    problems.push('doneLabel: a task needs a word for its state');
  if (isTask && openLabel === undefined)
    problems.push('openLabel: a task needs a word for its state');
  return problems;
});
