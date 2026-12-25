import { fileURLToPath } from 'node:url';

export const ownParts = [
  {
    find: /^@odere-pro\/ui-components-kit-svelte\/(\w+)\.svelte$/,
    replacement: fileURLToPath(new URL('./src/components/$1/$1.svelte', import.meta.url)),
  },
];
