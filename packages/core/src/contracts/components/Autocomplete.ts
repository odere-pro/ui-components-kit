import {
  boolean,
  defineContract,
  listOf,
  mayBeEmpty,
  optional,
  string,
  type PropsOf,
} from '../schema.ts';
import { problemsOf } from '../given.ts';
import { emptyText } from '../problems.ts';
import { filledProps, formControlProblems, formControlProps } from '../form-control.ts';

const options = [
  'Göteborg',
  'Helsingborg',
  'Jönköping',
  'Linköping',
  'Malmö',
  'Norrköping',
  'Örebro',
  'Stockholm',
  'Uppsala',
  'Västerås',
];
const base = {
  label: 'City',
  name: 'city',
  options,
  emptyLabel: 'No city of the list matches.',
  countLabel: 'Cities in the list: {count}',
};
const closed = {
  ...base,
  optionsOnly: true,
  invalidLabel: 'Invalid.',
  unknownMessage: 'Choose a city of the list.',
};

export const autocomplete = defineContract({
  name: 'Autocomplete',
  group: 'component',
  props: {
    ...formControlProps,
    ...filledProps,
    options: mayBeEmpty(listOf(string()), 'the page fills the list later'),
    value: optional(string()),
    emptyLabel: string(),
    countLabel: string(),
    optionsOnly: optional(boolean()),
    unknownMessage: optional(string()),
    autocomplete: optional(string()),
  },
  fixtures: {
    default: { ...base, help: 'Write a part of the name, or press the down arrow key.' },
    value: { ...base, value: 'Malmö' },
    optionsOnly: closed,
    invalid: {
      ...base,
      label: 'City (required)',
      required: true,
      invalidLabel: 'Invalid.',
      message: 'Write the city of the store.',
      help: 'The report goes to this city.',
    },
    required: { ...base, label: 'City (required)', required: true },
    disabled: { ...base, value: 'Malmö', disabled: true },
    filled: {
      ...base,
      value: 'Malmö',
      filledLabel: 'Filled by agent-2',
      help: 'The report goes to this city.',
    },
    long: {
      ...base,
      label: 'The store that gets the weekly report of the open orders',
      value: 'Each store of the north, the south and the east of the country',
      options: ['Each store of the north, the south and the east of the country', ...options],
    },
  },
});

export type AutocompleteProps = PropsOf<typeof autocomplete>;

export const autocompleteProblems = problemsOf(autocomplete.props, (props) => {
  const problems = [...formControlProblems(props), ...emptyText(props, ['emptyLabel'])];
  if (!props.countLabel.includes('{count}'))
    problems.push('countLabel: the text has no {count} for the number of options');
  if (props.options.some((option) => option.trim() === ''))
    problems.push('options: the text of an option is empty');
  if (new Set(props.options).size < props.options.length)
    problems.push('options: 2 options have the same text');
  return problems;
});
