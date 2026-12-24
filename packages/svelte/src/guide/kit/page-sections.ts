import { getContext, setContext } from 'svelte';

const KEY = Symbol('the sections of a guide page');

export const keepSections = (): Set<string> => setContext(KEY, new Set<string>());

export const addSection = (id: string): void => {
  getContext<Set<string> | undefined>(KEY)?.add(id);
};

export const checkSections = (
  title: string,
  sections: readonly { id: string }[],
  made: ReadonlySet<string>,
): '' => {
  const missing = sections.filter(({ id }) => !made.has(id)).map(({ id }) => id);
  if (missing.length > 0)
    throw new Error(`${title}: no KitSection has the id ${missing.join(', ')}`);
  return '';
};
