import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Plugin } from 'vite';

const SHIPPED = fileURLToPath(new URL('./src/while-shown.ts', import.meta.url));
const IN_TESTS = fileURLToPath(new URL('./src/test/while-shown.ts', import.meta.url));

export const testBinds = (): Plugin => ({
  name: 'test-binds',
  enforce: 'pre',
  resolveId(source, importer) {
    if (importer === undefined || importer === IN_TESTS || !source.startsWith('.'))
      return undefined;
    return resolve(dirname(importer.replace(/\?.*$/, '')), source) === SHIPPED
      ? IN_TESTS
      : undefined;
  },
});
