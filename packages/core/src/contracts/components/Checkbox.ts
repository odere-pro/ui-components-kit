import { boolean, defineContract, optional, string, type PropsOf } from '../schema.ts';
import { emptyText } from '../problems.ts';

export const checkbox = defineContract({
  name: 'Checkbox',
  group: 'component',
  props: {
    label: string(),
    name: string(),
    value: optional(string()),
    checked: optional(boolean()),
    required: optional(boolean()),
    disabled: optional(boolean()),
  },
  fixtures: {
    default: { label: 'Open a pull request', name: 'pull-request' },
    checked: { label: 'Run the tests first', name: 'tests', checked: true },
    required: { label: 'I read the changes (required)', name: 'read', required: true },
    disabled: { label: 'Run the tests first', name: 'tests', checked: true, disabled: true },
    long: {
      label:
        'Send the weekly report of the open orders of each store to the team after each run of the agent',
      name: 'report',
    },
  },
});

export type CheckboxProps = PropsOf<typeof checkbox>;

export const checkboxProblems = (props: CheckboxProps): string[] =>
  emptyText(props, ['label', 'name']);
