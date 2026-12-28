import {
  boolean,
  defineContract,
  listOf,
  mayBeEmpty,
  optional,
  shape,
  string,
  type PropsOf,
} from '../schema.ts';
import { problemsOf } from '../given.ts';
import { filledProps } from '../form-control.ts';
import { emptyText, optionListProblems } from '../problems.ts';

const options = [
  { value: 'day', label: 'Each day' },
  { value: 'week', label: 'Each week' },
  { value: 'month', label: 'Each month' },
];

export const optionGroup = defineContract({
  name: 'OptionGroup',
  group: 'component',
  props: {
    label: string(),
    name: string(),
    options: listOf(
      shape({
        value: mayBeEmpty(string(), 'the form sends an empty value'),
        label: string(),
        disabled: optional(boolean()),
      }),
    ),
    value: optional(string()),
    help: optional(string()),
    ...filledProps,
    message: optional(string()),
    invalidLabel: optional(string()),
    required: optional(boolean()),
    disabled: optional(boolean()),
  },
  fixtures: {
    default: {
      label: 'Send the report',
      name: 'report',
      value: 'week',
      options,
      help: 'The report comes at 08:00.',
    },
    noChoice: { label: 'Send the summary', name: 'summary', options },
    invalid: {
      label: 'Send the orders (required)',
      name: 'orders',
      options,
      required: true,
      invalidLabel: 'Invalid.',
      message: 'No option is chosen. Choose how often the orders come.',
      help: 'You can change this later.',
    },
    required: { label: 'Send the invoice (required)', name: 'invoice', options, required: true },
    disabled: {
      label: 'Send the backup',
      name: 'backup',
      value: 'day',
      options,
      help: 'Only an owner of the store can change this.',
      disabled: true,
    },
    disabledOption: {
      label: 'Send the forecast',
      name: 'forecast',
      value: 'month',
      options: [{ value: 'day', label: 'Each day', disabled: true }, ...options.slice(1)],
    },
    filled: {
      label: 'Send the plan',
      name: 'plan',
      value: 'day',
      options,
      filledLabel: 'Filled by agent-2',
      help: 'The plan comes at 08:00.',
    },
    long: {
      label: 'When the agent sends the weekly report of the open orders to the team of each store',
      name: 'run',
      value: 'run',
      options: [
        {
          value: 'run',
          label:
            'After each run of the agent, with the open orders of each store and the changes since the last report',
        },
        { value: 'week', label: 'Each week' },
      ],
      invalidLabel: 'Invalid.',
      message:
        'The team of 1 store has no address. Add the address in the settings of the store, or choose each week.',
      help: 'The report goes to each person who has the role of reader in the settings of the store.',
    },
  },
});

export type OptionGroupProps = PropsOf<typeof optionGroup>;

export const optionGroupProblems = problemsOf(optionGroup.props, (props) => [
  ...emptyText(props, ['label', 'name']),
  ...optionListProblems(props.options),
]);
