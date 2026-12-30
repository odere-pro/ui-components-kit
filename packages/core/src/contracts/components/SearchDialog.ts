import {
  boolean,
  defineContract,
  listOf,
  mayBeEmpty,
  number,
  oneOf,
  optional,
  shape,
  string,
  type Infer,
  type InferGiven,
} from '../schema.ts';
import { problemsOf } from '../given.ts';
import { keyShortcuts } from '../key-shortcuts.ts';
import { emptyText } from '../problems.ts';
import { searchDialogFixtures } from './SearchDialog.fixtures.ts';

export const searchDialogEvents = [
  'openSearch',
  'searchText',
  'choose',
  'chooseAction',
  'compose',
] as const;

export const resultAction = shape({ value: string(), label: string(), icon: optional(string()) });

export const searchResult = shape({
  label: string(),
  href: optional(string()),
  value: optional(string()),
  icon: optional(string()),
  context: optional(string()),
  endText: optional(string()),
  filter: optional(string()),
  actions: optional(listOf(resultAction)),
  mark: optional(oneOf(['pass', 'fail', 'warn'])),
  markLabel: optional(string()),
  keys: optional(listOf(string())),
  macKeys: optional(listOf(string())),
});

export const searchGroup = shape({
  label: string(),
  items: mayBeEmpty(listOf(searchResult), 'the group does not show'),
});

export const searchDialogProps = {
  label: string(),
  fieldLabel: string(),
  closeLabel: string(),
  resultsLabel: string(),
  count: string(),
  emptyText: string(),
  groups: mayBeEmpty(listOf(searchGroup), 'the results come later'),
  filtersLabel: optional(string()),
  filters: optional(
    listOf(
      shape({ value: mayBeEmpty(string(), 'the chip that shows all results'), label: string() }),
    ),
  ),
  hints: optional(listOf(shape({ label: string(), keys: listOf(string()) }))),
  shortcut: optional(string()),
  controlKey: optional(string()),
  searchPage: optional(string()),
  slashKey: optional(boolean()),
  omitButton: optional(boolean()),
  loadingText: optional(string()),
  loading: optional(boolean()),
  remote: optional(boolean()),
  icons: optional(listOf(string())),
  filterKeys: optional(boolean()),
  markFirst: optional(boolean()),
  actionsLabel: optional(string()),
  composeLabel: optional(string()),
  altKey: optional(string()),
  cutText: optional(string()),
  total: optional(number()),
};

export type SearchDialogProps = Infer<typeof searchDialogProps>;
export type ResultAction = Infer<{ action: typeof resultAction }>['action'];
export type SearchGroup = Infer<{ group: typeof searchGroup }>['group'];
export type GivenGroup = InferGiven<{ group: typeof searchGroup }>['group'];

export const searchDialog = defineContract({
  name: 'SearchDialog',
  group: 'component',
  props: searchDialogProps,
  fixtures: searchDialogFixtures,
});

export const SHORTCUT_OFF = 'off';
export const DEFAULT_SHORTCUT = 'k';

type Given = InferGiven<typeof searchDialogProps>;

export const searchShortcut = (shortcut = DEFAULT_SHORTCUT): string | undefined =>
  shortcut === SHORTCUT_OFF ? undefined : shortcut.trim().toLowerCase();

export const cutNote = (text: string | undefined, given: number, total = 0): string =>
  text === undefined || given === 0 || total <= given
    ? ''
    : text.replaceAll('{shown}', String(given)).replaceAll('{total}', String(total));

const filterProblems = ({ filters = [], filterKeys }: Given): string[] => {
  if (filters.length === 0)
    return filterKeys === true
      ? ['filterKeys: the keys change the filter, and the window has no filters']
      : [];
  const problems: string[] = [];
  if (filters[0]?.value !== '')
    problems.push('filters: the value of the first chip is not "", so no chip shows all results');
  const seen = new Set<string>();
  filters.forEach(({ value, label }, index) => {
    problems.push(...emptyText({ label }, ['label'], `filters[${String(index)}].`));
    if (seen.has(value)) problems.push(`filters: 2 chips have the value "${value}"`);
    seen.add(value);
  });
  return problems;
};

type GivenResult = Given['groups'][number]['items'][number];

const actionProblems = ({ actions }: GivenResult, path: string, label?: string): string[] => {
  if (actions === undefined) return [];
  const problems: string[] = [];
  if (actions.length < 2) problems.push(`${path}: a result has 2 actions or more, or none`);
  const seen = new Set<string>();
  actions.forEach((action, index) => {
    problems.push(...emptyText(action, ['value', 'label'], `${path}[${String(index)}].`));
    if (seen.has(action.value))
      problems.push(`${path}: 2 actions have the value "${action.value}"`);
    seen.add(action.value);
  });
  if (label === undefined) problems.push(`${path}: the actions of a result need an actionsLabel`);
  return problems;
};

const resultProblems = ({ groups, filters = [], actionsLabel }: Given): string[] => {
  const known = new Set(filters.map(({ value }) => value));
  const seen = new Set<string>();
  return groups.flatMap((group, at) => {
    const place = `groups[${String(at)}]`;
    const problems = emptyText(group, ['label'], `${place}.`);
    group.items.forEach((item, index) => {
      const path = `${place}.items[${String(index)}]`;
      problems.push(...emptyText(item, ['label'], `${path}.`));
      if (item.href !== undefined && item.value !== undefined)
        problems.push(`${path}: a result has a href for a link or a value for an action, not both`);
      if (item.value !== undefined && seen.has(item.value))
        problems.push(`${path}: 2 actions have the value "${item.value}"`);
      if (item.value !== undefined) seen.add(item.value);
      if (item.filter !== undefined && filters.length > 0 && !known.has(item.filter))
        problems.push(`${path}: no chip has the value "${item.filter}"`);
      problems.push(...actionProblems(item, `${path}.actions`, actionsLabel));
      if (item.macKeys !== undefined && item.keys === undefined)
        problems.push(`${path}: macKeys need keys`);
      if (item.mark !== undefined && item.markLabel === undefined)
        problems.push(
          `${path}.mark: a mark needs a markLabel, because a colour alone tells nothing`,
        );
    });
    return problems;
  });
};

type KeyedResult = Pick<GivenResult, 'keys' | 'macKeys' | 'actions'>;

export const resultShortcuts = ({ keys, macKeys, actions }: KeyedResult, hasMenu: boolean) => {
  const own = keyShortcuts(keys, macKeys);
  const more = hasMenu && actions !== undefined ? 'Alt+Enter' : undefined;
  return own === undefined || more === undefined ? (own ?? more) : `${own} ${more}`;
};

export const searchDialogProblems = problemsOf(searchDialogProps, (props) => {
  const problems = emptyText(props, [
    'label',
    'fieldLabel',
    'closeLabel',
    'resultsLabel',
    'count',
    'emptyText',
  ]);
  if (props.count.trim() !== '' && !props.count.includes('{shown}'))
    problems.push('count: the text has no {shown}, so nobody hears the number of results');
  if (props.total !== undefined && props.cutText === undefined)
    problems.push('total: it needs a cutText, so the user knows that more results exist');
  const shortcut = searchShortcut(props.shortcut);
  if (shortcut !== undefined && !/^[a-z0-9]$/.test(shortcut))
    problems.push(`shortcut: "${shortcut}" is not 1 letter, 1 digit or "${SHORTCUT_OFF}"`);
  return [...problems, ...filterProblems(props), ...resultProblems(props)];
});
