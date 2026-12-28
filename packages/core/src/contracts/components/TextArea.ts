import { defineContract, number, optional, string, type PropsOf } from '../schema.ts';
import { problemsOf } from '../given.ts';
import { filledProps, formControlProblems, formControlProps } from '../form-control.ts';

const LEAST_ROWS = 2;

export const textArea = defineContract({
  name: 'TextArea',
  group: 'component',
  props: {
    ...formControlProps,
    ...filledProps,
    value: optional(string()),
    rows: optional(number()),
    autocomplete: optional(string()),
  },
  fixtures: {
    default: {
      label: 'What the report must answer',
      name: 'question',
      value: 'Which stores have open orders?',
      help: 'The agent reads this before each run.',
    },
    invalid: {
      label: 'What the report must answer (required)',
      name: 'question',
      required: true,
      invalidLabel: 'Invalid.',
      message: 'Write 1 question or more.',
      help: 'The agent reads this before each run.',
    },
    rows: {
      label: 'Address of the store',
      name: 'address',
      rows: 2,
      autocomplete: 'street-address',
    },
    required: { label: 'Reason (required)', name: 'reason', required: true },
    disabled: {
      label: 'What the report must answer',
      name: 'question',
      value: 'Which stores have open orders?',
      disabled: true,
    },
    filled: {
      label: 'Note to the driver',
      name: 'note',
      value: 'Use the door at the back. Call the store first.',
      filledLabel: 'Filled by agent-2',
      help: 'The driver reads this before the trip.',
    },
    long: {
      label: 'What the weekly report must answer for each store of the country',
      name: 'question',
      value:
        'Which stores have open orders?\nHow many orders are late, and by how many days?\nWhich orders wait for a delivery?\nWhich customer waits the longest?\nSee the-list-of-the-open-orders-of-each-store-of-the-north-and-the-south',
    },
  },
});

export type TextAreaProps = PropsOf<typeof textArea>;

export const textAreaProblems = problemsOf(textArea.props, (props) => [
  ...formControlProblems(props),
  ...(props.rows === undefined || (Number.isInteger(props.rows) && props.rows >= LEAST_ROWS)
    ? []
    : [`rows: ${String(props.rows)} is not a whole number of ${String(LEAST_ROWS)} or more`]),
]);
