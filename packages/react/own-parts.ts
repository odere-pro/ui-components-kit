import { fileURLToPath } from 'node:url';

const sourceOf = (path: string): string => fileURLToPath(new URL(`./src/${path}`, import.meta.url));

export const ownParts = [
  {
    find: /^@odere-pro\/ui-components-kit-react\/Icon$/,
    replacement: sourceOf('Icon.tsx'),
  },
  {
    find: /^@odere-pro\/ui-components-kit-react\/(\w+)$/,
    replacement: sourceOf('components/$1/$1.tsx'),
  },
];
