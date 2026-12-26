import { createContext, useContext } from 'react';

const MadeSections = createContext<Set<string> | undefined>(undefined);

export const KeepSections = MadeSections.Provider;

export const useSection = (id: string): void => {
  useContext(MadeSections)?.add(id);
};

type Props = { title: string; sections: readonly { id: string }[] };

export function CheckSections({ title, sections }: Props) {
  const made = useContext(MadeSections);
  const missing = sections.filter(({ id }) => made?.has(id) !== true).map(({ id }) => id);
  if (missing.length > 0)
    throw new Error(`${title}: no KitSection has the id ${missing.join(', ')}`);
  return null;
}
