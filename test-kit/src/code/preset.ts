import { fileURLToPath } from 'node:url';

export const managerEntries = (entries: readonly string[] = []): string[] => [
  ...entries,
  fileURLToPath(new URL('./manager.ts', import.meta.url)),
];
