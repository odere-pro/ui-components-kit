import { boolean, defineContract, mayBeEmpty, optional, string, type PropsOf } from '../schema.ts';
import { problemsOf } from '../given.ts';
import { emptyText } from '../problems.ts';

export const option = defineContract({
  name: 'Option',
  group: 'component',
  props: {
    label: string(),
    name: string(),
    value: mayBeEmpty(string(), 'the form sends an empty value'),
    checked: optional(boolean()),
    required: optional(boolean()),
    disabled: optional(boolean()),
  },
  fixtures: {
    default: { label: 'Each week', name: 'rhythm', value: 'week' },
    checked: { label: 'Each day', name: 'rhythm-now', value: 'day', checked: true },
    required: { label: 'Each month', name: 'rhythm-first', value: 'month', required: true },
    disabled: {
      label: 'Each hour',
      name: 'rhythm-old',
      value: 'hour',
      checked: true,
      disabled: true,
    },
    long: {
      label:
        'After each run of the agent, with the open orders of each store and the changes since the last report',
      name: 'rhythm-run',
      value: 'run',
    },
  },
});

export type OptionProps = PropsOf<typeof option>;

export const optionProblems = problemsOf(option.props, (props) =>
  emptyText(props, ['label', 'name']),
);
