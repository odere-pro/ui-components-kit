import { fileURLToPath } from 'node:url';

export const managerEntries = (entries: readonly string[] = []): string[] => [
  fileURLToPath(new URL('./manager.ts', import.meta.url)),
  ...entries,
];
