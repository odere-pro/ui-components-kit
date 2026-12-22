export const emptyText = <P extends object>(
  props: P,
  keys: readonly (keyof P & string)[],
): string[] =>
  keys
    .filter((key) => {
      const value: unknown = props[key];
      return typeof value === 'string' && value.trim() === '';
    })
    .map((key) => `${key}: the text is empty`);

const ELEMENT_ID = /^[^\s#]+$/;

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
    if (!ELEMENT_ID.test(entry.id))
      problems.push(`${prop}: the id "${entry.id}" is not the id of an element`);
    if (entry.label.trim() === '') problems.push(`${prop}: the label of "${entry.id}" is empty`);
  }
  return problems;
};
