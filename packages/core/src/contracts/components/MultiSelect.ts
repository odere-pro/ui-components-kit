import { defineContract, listOf, optional, shape, string, type PropsOf } from '../schema.ts';
import { problemsOf } from '../given.ts';
import { filledProps, formControlProblems, formControlProps } from '../form-control.ts';
import { emptyText, optionListProblems } from '../problems.ts';

const options = [
  { value: 'north', label: 'North' },
  { value: 'south', label: 'South' },
  { value: 'east', label: 'East' },
  { value: 'west', label: 'West' },
];
const base = {
  label: 'Stores',
  name: 'store',
  options,
  noneLabel: 'No store',
  countLabel: '{count} stores',
};

export const multiSelect = defineContract({
  name: 'MultiSelect',
  group: 'component',
  props: {
    ...formControlProps,
    ...filledProps,
    options: listOf(shape({ value: string(), label: string() })),
    values: optional(listOf(string())),
    noneLabel: string(),
    countLabel: string(),
    requiredMessage: optional(string()),
  },
  fixtures: {
    default: { ...base, values: ['north', 'east'] },
    empty: base,
    one: { ...base, values: ['south'], help: 'The report counts the orders of these stores.' },
    invalid: {
      ...base,
      label: 'Stores (required)',
      required: true,
      requiredMessage: 'Choose 1 store or more.',
      invalidLabel: 'Invalid.',
      message: 'Choose 1 store or more.',
      help: 'The report counts the orders of these stores.',
    },
    required: {
      ...base,
      label: 'Stores (required)',
      required: true,
      requiredMessage: 'Choose 1 store or more.',
    },
    disabled: { ...base, values: ['north', 'east'], disabled: true },
    filled: {
      ...base,
      values: ['north', 'east'],
      filledLabel: 'Filled by agent-2',
      help: 'The report counts the orders of these stores.',
    },
    long: {
      ...base,
      label: 'The stores that get the weekly report of the open orders',
      values: ['all'],
      options: [
        { value: 'all', label: 'Each store of the north, the south and the east of the country' },
        ...options,
      ],
    },
  },
});

export type MultiSelectProps = PropsOf<typeof multiSelect>;

export const multiSelectSummary = (
  chosen: readonly string[],
  { noneLabel, countLabel }: Pick<MultiSelectProps, 'noneLabel' | 'countLabel'>,
): string => {
  const [first = noneLabel, ...others] = chosen;
  return others.length === 0 ? first : countLabel.replace('{count}', String(chosen.length));
};

export const multiSelectProblems = problemsOf(multiSelect.props, (props) => {
  const { options: entries, values = [], countLabel } = props;
  const problems = [
    ...formControlProblems(props),
    ...optionListProblems(entries),
    ...emptyText(props, ['noneLabel']),
  ];
  if (!countLabel.includes('{count}'))
    problems.push('countLabel: the text has no {count} for the number of choices');
  for (const value of values)
    if (entries.every((option) => option.value !== value))
      problems.push(`values: no option has the value "${value}"`);
  return problems;
});
