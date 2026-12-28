import { defineContract, listOf, mayBeEmpty, shape, string, type PropsOf } from '../schema.ts';
import { problemsOf } from '../given.ts';
import { emptyText } from '../problems.ts';

export const errorSummary = defineContract({
  name: 'ErrorSummary',
  group: 'component',
  props: {
    label: string(),
    errors: mayBeEmpty(
      listOf(shape({ name: string(), text: string() })),
      'the form has no error, so the summary is hidden',
    ),
  },
  fixtures: {
    default: {
      label: 'Error: 2 fields need a change',
      errors: [
        { name: 'store', text: 'Name: Give the store a name.' },
        {
          name: 'address',
          text: 'Web address: Write the full address, with https:// at the start.',
        },
      ],
    },
    one: {
      label: 'Error: 1 field needs a change',
      errors: [{ name: 'store', text: 'Name: Give the store a name.' }],
    },
    none: { label: 'Error: 0 fields need a change', errors: [] },
    long: {
      label: 'Error: 5 fields need a change',
      errors: [
        { name: 'store', text: 'Name: Give the store a name.' },
        {
          name: 'address',
          text: 'Web address: Write the full address, with https:// at the start.',
        },
        { name: 'report', text: 'Name of the report: Give the report a name.' },
        {
          name: 'day',
          text: 'Day of the first report: This day is in the past. Choose a day from tomorrow on, because the report of today is already on its way to the stores.',
        },
        { name: 'readers', text: 'Who gets the report: Choose 1 group or more.' },
      ],
    },
  },
});

export type ErrorSummaryProps = PropsOf<typeof errorSummary>;

export const errorSummaryProblems = problemsOf(errorSummary.props, (props) =>
  emptyText(props, ['label']),
);

export const errorHref = (name: string): string => `#${encodeURIComponent(name)}`;
