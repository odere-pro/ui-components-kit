export type Place = { part?: string; first?: number; level?: 2 | 3 };

export type SectionEntry = { id: string; title: string };

export const numberOf = (part: string | undefined, place: number): { number?: string } =>
  part === undefined ? {} : { number: `${part}.${String(place)}` };

export const placed = <Id extends string>(
  sections: readonly { id: Id; title: string }[],
  id: Id,
  { part, first = 1, level = 2 }: Place,
) => {
  const index = sections.findIndex((section) => section.id === id);
  const title = sections[index]?.title ?? '';
  return { id, title, level, linkLabel: `Link to ${title}`, ...numberOf(part, first + index) };
};
