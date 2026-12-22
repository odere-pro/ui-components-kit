import {
  boolean,
  defineContract,
  listOf,
  oneOf,
  optional,
  shape,
  string,
  type PropsOf,
} from '../schema.ts';
import { emptyText } from '../problems.ts';

export const fieldTypes = ['text', 'email', 'url', 'tel', 'password'] as const;

export const field = defineContract({
  name: 'Field',
  group: 'component',
  props: {
    label: string(),
    name: string(),
    value: optional(string()),
    type: optional(oneOf(fieldTypes, 'text')),
    options: optional(listOf(shape({ value: string(), label: string() }))),
    help: optional(string()),
    message: optional(string()),
    invalidLabel: optional(string()),
    autocomplete: optional(string()),
    required: optional(boolean()),
    disabled: optional(boolean()),
  },
  fixtures: {
    default: {
      label: 'Agent name',
      name: 'agent',
      value: 'agent-2',
      help: 'Shows on each message and change.',
    },
    invalid: {
      label: 'Branch',
      name: 'branch',
      value: 'agent/docs move',
      invalidLabel: 'Invalid.',
      message: 'A branch name has no spaces. Use a hyphen.',
      help: 'Letters, numbers and hyphens',
    },
    select: {
      label: 'Model',
      name: 'model',
      value: 'default',
      options: [
        { value: 'default', label: 'Default' },
        { value: 'small', label: 'Small' },
      ],
    },
    text: { label: 'Agent name', name: 'agent', type: 'text' },
    email: { label: 'Work email', name: 'email', type: 'email', autocomplete: 'email' },
    url: { label: 'Address of the repository', name: 'repository', type: 'url' },
    tel: { label: 'Phone number', name: 'phone', type: 'tel', autocomplete: 'tel' },
    password: {
      label: 'Password',
      name: 'password',
      type: 'password',
      autocomplete: 'current-password',
    },
    required: { label: 'Branch (required)', name: 'branch', required: true },
    disabled: { label: 'Agent name', name: 'agent', value: 'agent-2', disabled: true },
    long: {
      label: 'The name of the branch for the weekly report of each store',
      name: 'branch',
      value: 'a-branch-with-a-long-name-for-the-weekly-report-of-each-store',
      invalidLabel: 'Invalid.',
      message: 'The name has 61 characters. Use 50 characters or less, and no spaces.',
    },
  },
});

export type FieldProps = PropsOf<typeof field>;

export const fieldProblems = (props: FieldProps): string[] => {
  const { message, invalidLabel, options, type, value } = props;
  const problems = emptyText(props, ['label', 'name', 'help', 'message', 'invalidLabel']);
  if (message !== undefined && invalidLabel === undefined)
    problems.push('invalidLabel: a message needs the word in front of it');
  if (options === undefined) return problems;
  if (options.length === 0) problems.push('options: the list has no option');
  if (type !== undefined) problems.push('type: a Field with options has no type');
  if (value !== undefined && options.every((option) => option.value !== value))
    problems.push(`value: no option has the value "${value}"`);
  for (const [index, option] of options.entries())
    problems.push(...emptyText(option, ['label'], `options[${index}].`));
  return problems;
};
