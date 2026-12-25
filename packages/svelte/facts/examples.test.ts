import { globSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { beforeAll, describe, expect, it } from 'vitest';
import { agentParts, components, layouts, type Contract } from '@odere-pro/ui-components-kit-core';
import { eventsOf, listedSnippets } from './component.ts';
import { exampleProblems, type Known } from './example-problems.ts';
import { startExamples } from './example-server.ts';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (file: string): string => readFileSync(`${root}${file}`, 'utf8');
const contracts: readonly Contract[] = [...components, ...layouts, ...agentParts];
const known: ReadonlyMap<string, Known> = new Map(
  contracts.map((contract) => [
    contract.name,
    {
      contract,
      snippets: listedSnippets(read(`../core/advice/${contract.name}.md`)),
      events: eventsOf(read(`../../specs/${contract.name}.md`)),
    },
  ]),
);
const files = globSync(['src/components/*/example/*.svelte', 'examples/patterns/*.svelte'], {
  cwd: root,
}).sort();

describe('the examples', () => {
  it('are 1 for each component and 5 patterns', () => {
    const names = contracts
      .map(({ name }) => `src/components/${name}/example/${name}.svelte`)
      .sort();
    expect(files.filter((file) => !file.includes('/patterns/'))).toEqual(names);
    expect(files.filter((file) => file.includes('/patterns/'))).toHaveLength(5);
  });

  it.each(files)('%s compiles with no warning, and its props fit the contracts', (file) =>
    expect(exampleProblems(read(file), file, known)).toEqual([]),
  );
});

describe('the examples on a server', () => {
  let pages: ReadonlyMap<string, string>;
  beforeAll(async () => {
    const examples = await startExamples();
    try {
      pages = new Map(await Promise.all(files.map(examples.pageOf)));
    } finally {
      await examples.stop();
    }
  }, 90_000);

  it.each(files)('%s renders', (file) => expect(pages.get(file)).toContain('ui-'));
});

describe('a wrong example', () => {
  const page = (markup: string, name = 'Badge'): string =>
    `<script lang="ts">\n  import ${name} from '@odere-pro/ui-components-kit-svelte/${name}.svelte';\n</script>\n\n${markup}\n`;
  const problems = (markup: string, name?: string): string[] =>
    exampleProblems(page(markup, name), 'Wrong.svelte', known);

  it.each([
    ['<Badge label="Pass" tone="pass" />', []],
    ['<Badge tone="pass" />', ['Badge needs the prop label']],
    ['<Badge label="Pass" tone="green" />', ['Badge.tone has a wrong value']],
    ['<Badge label={4} />', ['Badge.label has a wrong value']],
    ['<Badge label="Pass" color="red" />', ['Badge has no prop color']],
    ['<Badge label="Pass">Pass</Badge>', ['Badge has no snippet children']],
    ['<Badge label="Pass" onconfirm={print} />', ['Badge has no prop onconfirm']],
    ['<p>Pass</p>', ['Badge is not used']],
    ['{#if true}<Badge />{/if}', ['Badge needs the prop label']],
  ])('%s gives %j', (markup, expected) => expect(problems(markup)).toEqual(expected));

  it('names a component with no import and a component that does not exist', () => {
    expect(problems('<Badge label="Pass" /><Kicker text="A" />')).toEqual(['Kicker has no import']);
    expect(problems('<Chip />', 'Chip')).toEqual(['Chip is not a component of the library']);
  });

  it('names a warning of the compiler, and stops on a wrong syntax', () => {
    expect(problems('<Badge label="Pass" /><img src="a.png" />')).toContain(
      'a11y_missing_attribute',
    );
    expect(() => problems('<Badge label="Pass"')).toThrow();
  });
});
