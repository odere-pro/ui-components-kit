export type RootAttributes = Readonly<Record<string, unknown>>;

const CLASS_NAMES = ['class', 'className'] as const;

export const rootAttributes = (
  own: RootAttributes,
  page: RootAttributes,
): Record<string, unknown> => {
  const set = Object.fromEntries(Object.entries(own).filter(([, value]) => value !== undefined));
  const attributes: Record<string, unknown> = { ...set, ...page, ...set };
  for (const name of CLASS_NAMES) {
    if (set[name] && page[name]) attributes[name] = `${String(set[name])} ${String(page[name])}`;
  }
  return attributes;
};
