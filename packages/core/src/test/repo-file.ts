import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

export const repoFile = (path: string): string =>
  readFileSync(resolve(import.meta.dirname, '../../../..', path), 'utf8');
