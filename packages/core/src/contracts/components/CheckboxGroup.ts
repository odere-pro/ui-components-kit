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
  { value: 'store-1', label: 'Store 1' },
  { value: 'store-2', label: 'Store 2' },
  { value: 'store-3', label: 'Store 3' },
];

export const checkboxGroup = defineContract({
  name: 'CheckboxGroup',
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
    values: optional(listOf(string())),
    help: optional(string()),
    ...filledProps,
    message: optional(string()),
    invalidLabel: optional(string()),
    disabled: optional(boolean()),
  },
  fixtures: {
    default: {
      label: 'Stores in the report',
      name: 'report-store',
      values: ['store-1', 'store-3'],
      options,
      help: 'The report has 1 table for each store.',
    },
    noChoice: { label: 'Stores in the summary', name: 'summary-store', options },
    invalid: {
      label: 'Stores in the order (1 or more)',
      name: 'order-store',
      options,
      invalidLabel: 'Invalid.',
      message: 'No store is chosen. Choose 1 store or more.',
      help: 'You can change this later.',
    },
    disabled: {
      label: 'Stores in the backup',
      name: 'backup-store',
      values: ['store-2'],
      options,
      help: 'Only an owner of the store can change this.',
      disabled: true,
    },
    disabledOption: {
      label: 'Stores in the forecast',
      name: 'forecast-store',
      values: ['store-1'],
      options: [{ value: 'store-1', label: 'Store 1', disabled: true }, ...options.slice(1)],
    },
    filled: {
      label: 'The driver must know',
      name: 'driver',
      values: ['call'],
      options: [
        { value: 'cold', label: 'Cold goods' },
        { value: 'call', label: 'Call the store first' },
      ],
      filledLabel: 'Filled by delivery-planner-for-the-northern-stores',
    },
    long: {
      label: 'The stores whose open orders the agent puts in the weekly report of the team',
      name: 'long-store',
      values: ['north'],
      options: [
        {
          value: 'north',
          label:
            'Each store in the north, with the stores that opened after the last report and have no orders yet',
        },
        { value: 'south', label: 'Each store in the south' },
      ],
      invalidLabel: 'Invalid.',
      message:
        'The team of 1 store has no address. Add the address in the settings of the store, or remove the store.',
      help: 'The report goes to each person who has the role of reader in the settings of the store.',
    },
  },
});

export type CheckboxGroupProps = PropsOf<typeof checkboxGroup>;

export const checkboxGroupProblems = problemsOf(checkboxGroup.props, (props) => [
  ...emptyText(props, ['label', 'name']),
  ...optionListProblems(props.options),
]);
