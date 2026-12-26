export const LIBRARIES = [
  { name: 'astro', label: 'Astro' },
  { name: 'svelte', label: 'Svelte' },
  { name: 'react', label: 'React' },
] as const;

export type LibraryName = (typeof LIBRARIES)[number]['name'];

export const labelOf = (name: LibraryName): string =>
  LIBRARIES.find((library) => library.name === name)?.label ?? name;
