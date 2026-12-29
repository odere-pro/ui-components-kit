import { globSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { chooseGroups } from '@odere-pro/ui-components-kit-test-kit/choose-by-need.ts';

const folder = fileURLToPath(new URL('../../../components/', import.meta.url));
const ids = globSync('**/*.stories.ts', { cwd: folder }).flatMap((file) => {
  const text = readFileSync(`${folder}${file}`, 'utf8');
  const id = /\bid: '([^']+)'/.exec(text)?.[1];
  return [...text.matchAll(/^export const (\w+)/gm)].map(
    ([, name = '']) => `${String(id)}--${name.replace(/\B[A-Z]/g, '-$&').toLowerCase()}`,
  );
});

describe('the page "Choose by need"', () => {
  it('links each component to a story of its own', () => {
    const links = chooseGroups.flatMap(({ rows }) =>
      rows.map(({ href }) => href.replace('./?path=/story/', '')),
    );
    expect(links.length).toBeGreaterThan(0);
    expect(links.filter((id) => !ids.includes(id))).toEqual([]);
  });
});
