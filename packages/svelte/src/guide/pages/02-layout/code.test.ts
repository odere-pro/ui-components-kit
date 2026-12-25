import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { compile } from 'svelte/compiler';
import { describe, expect, it } from 'vitest';
import { startCode } from '../01-principles/start-code.ts';
import { appCode, documentCode, partCode } from './code.ts';

const components = fileURLToPath(new URL('../../../components', import.meta.url));
const samples = { startCode, appCode, documentCode, partCode };
const codeOf = (block: string): string => block.split('\n').slice(1, -1).join('\n');
const importsOf = (code: string) => [...code.matchAll(/import (?:(\w+) from )?'([^']+)';/g)];

describe.each(Object.entries(samples))('the code sample %s', (_, block) => {
  const code = codeOf(block);

  it('is a Svelte file with no warning', () => {
    expect(block.startsWith('```svelte\n')).toBe(true);
    const { warnings } = compile(code, { filename: 'Sample.svelte', runes: true });
    expect(warnings.map(({ message }) => message)).toEqual([]);
  });

  it('imports the theme and only components of the library', () => {
    const [theme, ...used] = importsOf(code);
    expect(theme?.[2]).toBe('@odere-pro/ui-components-kit-css/theme.css');
    expect(used.length).toBeGreaterThan(0);
    for (const [, name = '', path] of used) {
      expect(path).toBe(`@odere-pro/ui-components-kit-svelte/${name}.svelte`);
      expect(existsSync(`${components}/${name}/${name}.svelte`), name).toBe(true);
      expect(code).toContain(`<${name}`);
    }
  });
});
