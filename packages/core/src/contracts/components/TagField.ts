import { defineContract, listOf, mayBeEmpty, optional, string, type PropsOf } from '../schema.ts';
import { problemsOf } from '../given.ts';
import { emptyText } from '../problems.ts';
import { formControlProblems, formControlProps } from '../form-control.ts';

const base = {
  label: 'Subjects',
  name: 'subject',
  addLabel: 'Add',
  removeLabel: 'Remove {entry}',
  addedText: '{entry} is added.',
  removedText: '{entry} is removed.',
  knownText: '{entry} is in the list already.',
};

const subjects = ['Deliveries', 'Returns', 'Opening hours'];
const withValues = {
  ...base,
  values: subjects,
  help: 'Press Enter after each subject.',
};

export const tagFieldEvents = ['addEntry', 'removeEntry'] as const;

export const tagField = defineContract({
  name: 'TagField',
  group: 'component',
  props: {
    ...formControlProps,
    addLabel: string(),
    removeLabel: string(),
    addedText: string(),
    removedText: string(),
    knownText: string(),
    values: optional(mayBeEmpty(listOf(string()), 'the field has no entry')),
    suggestions: optional(mayBeEmpty(listOf(string()), 'the page fills the list later')),
    emptyLabel: optional(string()),
    countLabel: optional(string()),
  },
  fixtures: {
    default: withValues,
    empty: base,
    suggestions: {
      ...base,
      label: 'Cities',
      name: 'city',
      values: ['Stockholm', 'Malmö'],
      suggestions: ['Göteborg', 'Lund', 'Malmö', 'Stockholm', 'Uppsala', 'Örebro'],
      emptyLabel: 'No city of the list matches. Press Enter to add your text.',
      countLabel: 'Cities in the list: {count}',
    },
    invalid: {
      ...base,
      label: 'Subjects (required)',
      required: true,
      invalidLabel: 'Invalid.',
      message: 'Add 1 subject or more.',
    },
    required: { ...base, label: 'Subjects (required)', required: true },
    disabled: { ...withValues, disabled: true },
    long: {
      ...base,
      values: [
        ...subjects,
        'Orders that wait for more than 2 days in each store of the south and west coast.',
        'Stock',
        'Suppliers',
        'Gift cards',
        'Repairs',
        'Staff',
        'Parking',
        'Local products',
        'Events in the store',
      ],
    },
  },
});

export type TagFieldProps = PropsOf<typeof tagField>;

const entryTexts = ['removeLabel', 'addedText', 'removedText', 'knownText'] as const;

const listProblems = (
  prop: 'values' | 'suggestions',
  noun: string,
  texts: readonly string[] = [],
): string[] => [
  ...(texts.some((text) => text.trim() === '') ? [`${prop}: the text of ${noun} is empty`] : []),
  ...(new Set(texts).size < texts.length ? [`${prop}: 2 texts are the same`] : []),
];

export const tagFieldProblems = problemsOf(tagField.props, (props) => {
  const { values, suggestions, emptyLabel, countLabel } = props;
  return [
    ...formControlProblems(props),
    ...emptyText(props, ['addLabel', ...entryTexts]),
    ...entryTexts
      .filter((name) => props[name].trim() !== '' && !props[name].includes('{entry}'))
      .map((name) => `${name}: the text has no {entry} for the text of the entry`),
    ...listProblems('values', 'an entry', values),
    ...listProblems('suggestions', 'a suggestion', suggestions),
    ...(suggestions !== undefined && emptyLabel === undefined
      ? ['emptyLabel: suggestions need this text']
      : []),
    ...(suggestions !== undefined && countLabel?.includes('{count}') !== true
      ? ['countLabel: suggestions need this text, with {count} in it']
      : []),
  ];
});

export const entryText = (text: string | undefined, entry: string): string =>
  (text ?? '').replaceAll('{entry}', () => entry);

export const entriesText = (values: readonly string[] = []): string => values.join(', ');
