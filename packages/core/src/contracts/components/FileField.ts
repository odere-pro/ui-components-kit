import { boolean, defineContract, optional, string, type PropsOf } from '../schema.ts';
import { problemsOf } from '../given.ts';
import { formControlProblems, formControlProps } from '../form-control.ts';

export const fileField = defineContract({
  name: 'FileField',
  group: 'component',
  props: {
    ...formControlProps,
    accept: optional(string()),
    multiple: optional(boolean()),
    dropLabel: optional(string()),
  },
  fixtures: {
    default: {
      label: 'List of the orders',
      name: 'orders',
      accept: '.csv,text/csv',
      help: 'A CSV file of 5 MB or less',
    },
    multiple: { label: 'Images of the store', name: 'images', accept: 'image/*', multiple: true },
    dropLabel: {
      label: 'List of the orders',
      name: 'orders',
      accept: '.csv,text/csv',
      dropLabel: 'Drop a CSV file here, or choose one.',
      help: 'A CSV file of 5 MB or less',
    },
    invalid: {
      label: 'List of the orders (required)',
      name: 'orders',
      accept: '.csv,text/csv',
      required: true,
      invalidLabel: 'Invalid.',
      message: 'Choose a CSV file.',
      help: 'A CSV file of 5 MB or less',
    },
    required: { label: 'Contract (required)', name: 'contract', required: true },
    disabled: { label: 'List of the orders', name: 'orders', disabled: true },
    long: {
      label: 'The list of the open orders of each store of the country',
      name: 'orders',
      multiple: true,
      invalidLabel: 'Invalid.',
      message:
        'The file the-list-of-the-open-orders-of-each-store-of-the-country.csv has no orders.',
    },
  },
});

export const fileFieldEvents = ['chooseFiles'] as const;

export type FileFieldProps = PropsOf<typeof fileField>;

export const fileFieldProblems = problemsOf(fileField.props, formControlProblems);
