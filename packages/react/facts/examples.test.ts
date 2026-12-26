import { globSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createElement, type ComponentType } from 'react';
import { renderToString } from 'react-dom/server';
import { beforeAll, describe, expect, it } from 'vitest';
import { agentParts, components, layouts, type Contract } from '@odere-pro/ui-components-kit-core';
import { formProblems, typeProblems } from './example-types.ts';

const root = fileURLToPath(new URL('..', import.meta.url));
const contracts: readonly Contract[] = [...components, ...layouts, ...agentParts];
const files = globSync(['src/components/*/example/*.tsx', 'examples/patterns/*.tsx'], {
  cwd: root,
}).sort();
const pages = import.meta.glob<{ default: ComponentType }>(
  ['../src/components/*/example/*.tsx', '../examples/patterns/*.tsx'],
  { eager: true },
);

const draftOf = (markup: string, name = 'Badge'): string =>
  `import ${name} from '@odere-pro/ui-components-kit-react/${name}';\n\nexport const page = ${markup};\n`;
const mistakes = [
  ['<Badge label="Pass" tone="pass" />', undefined],
  ['<Badge tone="pass" />', "'label' is missing"],
  ['<Badge label="Pass" tone="green" />', `'"green"' is not assignable`],
  ['<Badge label={4} />', "'number' is not assignable"],
  ['<Badge label="Pass" tint="red" />', "'tint' does not exist"],
  ['<Badge label="Pass">Pass</Badge>', "'children' does not exist"],
  ['<Badge label="Pass" onConfirm={print} />', "'onConfirm' does not exist"],
  ['<Badge label="Pass" /', 'expected'],
] as const;
const drafts = new Map([
  ...mistakes.map(
    ([markup], index) => [`${root}facts/draft-${index}.tsx`, draftOf(markup)] as const,
  ),
  [`${root}facts/draft-chip.tsx`, draftOf('<Chip />', 'Chip')],
]);

let types: ReadonlyMap<string, readonly string[]>;
beforeAll(() => {
  types = typeProblems(
    files.map((file) => `${root}${file}`),
    drafts,
  );
}, 90_000);

describe('the examples', () => {
  it('are 1 for each component and 5 patterns', () => {
    const names = contracts.map(({ name }) => `src/components/${name}/example/${name}.tsx`).sort();
    expect(files.filter((file) => !file.includes('/patterns/'))).toEqual(names);
    expect(files.filter((file) => file.includes('/patterns/'))).toHaveLength(5);
  });

  it.each(files)('%s compiles, and starts with use client only when it needs it', (file) => {
    expect(types.get(`${root}${file}`)).toEqual([]);
    expect(formProblems(readFileSync(`${root}${file}`, 'utf8'))).toEqual([]);
  });

  it.each(files)('%s renders on the server', (file) => {
    const page = pages[`../${file}`];
    expect(page && renderToString(createElement(page.default))).toContain('ui-');
  });
});

describe('an invalid example', () => {
  it.each(mistakes.map(([markup, expected], index) => [markup, expected, index] as const))(
    '%s gives %j',
    (_, expected, index) => {
      const found = types.get(`${root}facts/draft-${index}.tsx`)?.join('\n');
      if (expected === undefined) expect(found).toBe('');
      else expect(found).toContain(expected);
    },
  );

  it('names a component that does not exist, and an import with another name', () => {
    expect(types.get(`${root}facts/draft-chip.tsx`)?.join()).toContain('Cannot find module');
    expect(formProblems("import Mark from '@odere-pro/ui-components-kit-react/Badge';\n")).toEqual([
      'Mark comes from @odere-pro/ui-components-kit-react/Badge',
    ]);
  });

  it('names a hook or a listener with no use client, and a use client that nothing needs', () => {
    expect(formProblems('<Dialog onConfirm={remove} />')).toEqual(["'use client' is missing"]);
    expect(formProblems('const [a] = useState<string>();')).toEqual(["'use client' is missing"]);
    expect(formProblems("'use client';\n\n<Badge />")).toEqual(["'use client' is not needed"]);
  });
});
