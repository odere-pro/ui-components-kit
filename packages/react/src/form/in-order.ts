export const inOrder = (
  options: readonly { readonly value: string }[],
  values: readonly string[] | null | undefined,
): string[] | undefined =>
  Array.isArray(values)
    ? options.map(({ value }) => value).filter((value) => values.includes(value))
    : undefined;
