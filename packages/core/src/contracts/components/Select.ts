import {
  defineContract,
  listOf,
  mayBeEmpty,
  optional,
  shape,
  string,
  type PropsOf,
} from '../schema.ts';
import { problemsOf } from '../given.ts';
import {
  filledProps,
  formControlProblems,
  formControlProps,
  labelHiddenProps,
} from '../form-control.ts';
import { optionListProblems } from '../problems.ts';

const options = [
  { value: 'default', label: 'Default' },
  { value: 'small', label: 'Small' },
  { value: 'large', label: 'Large' },
];
const store = { label: 'Store (required)', name: 'store', required: true };
const stores = [
  { value: '', label: 'Choose a store' },
  { value: 'north', label: 'North' },
  { value: 'south', label: 'South' },
];

export const select = defineContract({
  name: 'Select',
  group: 'component',
  props: {
    ...formControlProps,
    ...labelHiddenProps,
    ...filledProps,
    options: listOf(shape({ value: mayBeEmpty(string(), 'no choice yet'), label: string() })),
    value: optional(string()),
    autocomplete: optional(string()),
  },
  fixtures: {
    default: { label: 'Model', name: 'model', value: 'default', options },
    help: {
      label: 'Model',
      name: 'model',
      value: 'small',
      options,
      help: 'The next run of the agent uses it.',
    },
    invalid: {
      ...store,
      options: stores,
      invalidLabel: 'Invalid.',
      message: 'Choose the store of the report.',
      help: 'The report counts the orders of this store.',
    },
    labelHidden: {
      label: 'Store of order 2184',
      name: 'store',
      value: 'north',
      options: stores,
      labelHidden: true,
    },
    required: { ...store, options: stores },
    disabled: { label: 'Model', name: 'model', options, disabled: true },
    filled: {
      label: 'From (required)',
      name: 'from',
      value: 'malmo',
      options: [
        { value: 'malmo', label: 'Malmö' },
        { value: 'lund', label: 'Lund' },
        { value: 'uppsala', label: 'Uppsala' },
      ],
      required: true,
      filledLabel: 'Filled by agent-2',
    },
    long: {
      label: 'The store that gets the weekly report of the open orders',
      name: 'store',
      value: 'all',
      options: [
        { value: 'all', label: 'Each store of the north, the south and the east of the country' },
        { value: 'north', label: 'North' },
      ],
    },
  },
});

export type SelectProps = PropsOf<typeof select>;

export const selectProblems = problemsOf(select.props, (props) => {
  const { options: entries, value } = props;
  const problems = [...formControlProblems(props), ...optionListProblems(entries)];
  if (value !== undefined && entries.every((option) => option.value !== value))
    problems.push(`value: no option has the value "${value}"`);
  return problems;
});
