import { existsSync, globSync, readFileSync } from 'node:fs';
import { basename, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { shownCode } from './shown-code.ts';

const pages = fileURLToPath(new URL('..', import.meta.url));
const components = fileURLToPath(new URL('../../../components/', import.meta.url));
const files = globSync('{09,10,11}-*/example/*.tsx', { cwd: pages }).map(
  (file) => `${pages}${file}`,
);

const importsOf = (code: string): string[] =>
  [...code.matchAll(/from '([^']+)'/g)].map(([, path]) => path ?? '');

describe('the code that a page shows', () => {
  it('finds the examples', () => expect(files.length).toBeGreaterThan(0));

  it.each(files.map((file) => [basename(file), file]))(
    '%s imports only what a reader has',
    (_, file) => {
      const paths = importsOf(shownCode(readFileSync(file, 'utf8')));
      expect(paths.length).toBeGreaterThan(0);
      for (const path of paths) {
        const component = /^@odere-pro\/ui-components-kit-react\/(\w+)$/.exec(path)?.[1];
        const folder = component === 'Icon' ? '../' : `${component}/`;
        const isThere =
          component === undefined
            ? /^(?:react|react-dom|@odere-pro\/ui-components-kit-(?:core|icons))$/.test(path) ||
              existsSync(`${dirname(file)}/${path}.tsx`)
            : existsSync(`${components}${folder}${component}.tsx`);
        expect(isThere, path).toBe(true);
      }
    },
  );
});
