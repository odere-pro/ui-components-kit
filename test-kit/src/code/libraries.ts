import type { Library } from './types.ts';

export const SCOPE = '@odere-pro/ui-components-kit-';

const FILE_ENDINGS: Readonly<Record<Library, string>> = {
  astro: '.astro',
  svelte: '.svelte',
  react: '.tsx',
};

export const PART_FILE = /\.(?:astro|svelte|tsx)$/;

export const fileEnding = (library: Library): string => FILE_ENDINGS[library];

export const importOf = (library: Library, part: string): string =>
  `${SCOPE}${library}/${part}${library === 'react' ? '' : fileEnding(library)}`;

export const besideOf = (library: Library, file: string): string =>
  `./${library === 'react' ? file.replace(/\.tsx?$/, '') : file}`;
