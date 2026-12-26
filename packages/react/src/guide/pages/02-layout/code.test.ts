import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { describe, expect, it } from 'vitest';
import { startCode } from '../01-principles/start-code.ts';
import { appCode, documentCode, partCode } from './code.ts';

const components = fileURLToPath(new URL('../../../components', import.meta.url));
const samples = { startCode, appCode, documentCode, partCode };
const codeOf = (block: string): string => block.split('\n').slice(1, -1).join('\n');
const importsOf = (code: string) => [...code.matchAll(/import (?:(\w+) from )?'([^']+)';/g)];

describe.each(Object.entries(samples))('the code sample %s', (_, block) => {
  const code = codeOf(block);

  it('is a TSX file with no fault', () => {
    expect(block.startsWith('```tsx\n')).toBe(true);
    const { diagnostics = [] } = ts.transpileModule(code, {
      fileName: 'Sample.tsx',
      reportDiagnostics: true,
      compilerOptions: { jsx: ts.JsxEmit.ReactJSX },
    });
    expect(diagnostics.map(({ messageText }) => messageText)).toEqual([]);
  });

  it('imports the theme and only components of the library', () => {
    const [theme, ...used] = importsOf(code);
    expect(theme?.[2]).toBe('@odere-pro/ui-components-kit-css/theme.css');
    expect(used.length).toBeGreaterThan(0);
    for (const [, name = '', path] of used) {
      expect(path).toBe(`@odere-pro/ui-components-kit-react/${name}`);
      expect(existsSync(`${components}/${name}/${name}.tsx`), name).toBe(true);
      expect(code).toContain(`<${name}`);
    }
  });
});
