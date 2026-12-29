import { defineContract, oneOf, optional, string, type PropsOf } from '../schema.ts';
import { problemsOf } from '../given.ts';
import {
  filledProps,
  formControlProblems,
  formControlProps,
  labelHiddenProps,
} from '../form-control.ts';
import { limitProblems } from './field-limits.ts';

export const fieldTypes = [
  'text',
  'email',
  'url',
  'tel',
  'password',
  'search',
  'number',
  'date',
  'time',
  'datetime-local',
] as const;

export const field = defineContract({
  name: 'Field',
  group: 'component',
  props: {
    ...formControlProps,
    ...labelHiddenProps,
    ...filledProps,
    value: optional(string()),
    type: optional(oneOf(fieldTypes, 'text')),
    min: optional(string()),
    max: optional(string()),
    step: optional(string()),
    autocomplete: optional(string()),
    showLabel: optional(string()),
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
    labelHidden: {
      label: 'Pieces of the wool blanket',
      name: 'pieces',
      type: 'number',
      value: '1',
      min: '0',
      labelHidden: true,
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
    passwordShow: {
      label: 'Password',
      name: 'password',
      type: 'password',
      autocomplete: 'current-password',
      showLabel: 'Show password',
    },
    searchType: { label: 'Name of the run', name: 'run', type: 'search', value: 'report' },
    number: {
      label: 'Agents at the same time',
      name: 'agents',
      type: 'number',
      value: '4',
      min: '1',
      max: '8',
      help: '1 to 8',
    },
    date: {
      label: 'First day',
      name: 'day',
      type: 'date',
      value: '2026-12-24',
      min: '2026-12-01',
    },
    time: { label: 'Start of the run', name: 'start', type: 'time', value: '09:30', step: '900' },
    datetimeLocal: {
      label: 'End of the run',
      name: 'end',
      type: 'datetime-local',
      value: '2026-12-24T17:00',
    },
    required: { label: 'Branch (required)', name: 'branch', required: true },
    disabled: { label: 'Agent name', name: 'agent', value: 'agent-2', disabled: true },
    filled: {
      label: 'Boxes (required)',
      name: 'boxes',
      type: 'number',
      value: '7',
      required: true,
      filledLabel: 'Filled by agent-2',
      help: '16 boxes fit in the van.',
    },
    filledInvalid: {
      label: 'Day (required)',
      name: 'day',
      type: 'date',
      value: '2026-12-13',
      required: true,
      invalidLabel: 'Invalid.',
      message: 'This day is in the past.',
      filledLabel: 'Filled by agent-2',
      help: 'The van leaves on this day.',
    },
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

export const fieldProblems = problemsOf(field.props, (props) => [
  ...formControlProblems(props),
  ...limitProblems(props),
  ...(props.showLabel !== undefined && props.type !== 'password'
    ? [`showLabel: the type "${props.type ?? 'text'}" hides no text`]
    : []),
]);
