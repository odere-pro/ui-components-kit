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
