export const emptyText = <P extends object>(
  props: P,
  keys: readonly (keyof P & string)[],
  path = '',
): string[] =>
  keys
    .filter((key) => {
      const value: unknown = props[key];
      return typeof value === 'string' && value.trim() === '';
    })
    .map((key) => `${path}${key}: the text is empty`);

export const finiteProblems = <K extends string>(
  props: Readonly<Record<K, number>>,
  keys: readonly K[],
  path = '',
): string[] =>
  keys
    .filter((key) => !Number.isFinite(props[key]))
    .map((key) => `${path}${key}: ${props[key]} is not a finite number`);

export const numberProblems = <K extends string>(
  props: Readonly<Record<K, number>>,
  keys: readonly K[],
  path = '',
): string[] =>
  keys.flatMap((key) =>
    props[key] < 0 && Number.isFinite(props[key])
      ? [`${path}${key}: the value is negative`]
      : finiteProblems(props, [key], path),
  );

export const headingLevelProblems = (level: number | undefined): string[] =>
  level === undefined || [2, 3, 4, 5, 6].includes(level)
    ? []
    : [`level: a title is an h2 to an h6, not an h${String(level)}`];

export const countProblems = <K extends string>(
  props: Readonly<Record<K, number>>,
  keys: readonly K[],
  path = '',
): string[] =>
  keys
    .filter((key) => !Number.isInteger(props[key]) || props[key] < 0)
    .map((key) => `${path}${key}: the count is not a whole number of 0 or more`);

const ELEMENT_ID = /^[^\s#]+$/;

export const elementIdProblems = (prop: string, id: string): string[] =>
  ELEMENT_ID.test(id) ? [] : [`${prop}: the id "${id}" is not the id of an element`];

export const linkListProblems = (
  prop: string,
  noun: string,
  entries: readonly { id: string; label: string }[],
): string[] => {
  const problems: string[] = [];
  if (entries.length === 0) problems.push(`${prop}: the list has no ${noun}`);
  const seen = new Set<string>();
  for (const { id } of entries) {
    if (id !== '' && seen.has(id)) problems.push(`${prop}: 2 ${noun}s have the id "${id}"`);
    seen.add(id);
  }
  for (const entry of entries) {
    problems.push(...elementIdProblems(prop, entry.id));
    if (entry.label.trim() === '') problems.push(`${prop}: the label of "${entry.id}" is empty`);
  }
  return problems;
};
