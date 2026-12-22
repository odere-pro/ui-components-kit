import { globSync, readFileSync } from 'node:fs';
import { matchesGlob } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const src = fileURLToPath(new URL('..', import.meta.url));
const warmUp = 'test/RenderServerWarmUp.astro';

const patterns = [...readFileSync(`${src}${warmUp}`, 'utf8').matchAll(/'(!?)(\.[^']+)'/g)].map(
  ([, not, path]) => ({
    not: not === '!',
    path: path?.replace(/^\.\.\//, '').replace(/^\.\//, 'test/') ?? '',
  }),
);

const isWarm = (file: string): boolean =>
  patterns.some(({ not, path }) => !not && matchesGlob(file, path)) &&
  !patterns.some(({ not, path }) => not && matchesGlob(file, path));

describe('RS-2 the warm-up render compiles each Astro file that a story can render', () => {
  it('leaves out only the warm-up component itself', () => {
    const files = globSync('**/*.astro', { cwd: src }).filter(
      (file) => !file.startsWith('a11y-fault/'),
    );
    expect(files.length).toBeGreaterThan(0);
    expect(files.filter((file) => !isWarm(file))).toEqual([warmUp]);
  });
});
