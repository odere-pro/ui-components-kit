import { globSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { agentParts, components, layouts, type Contract } from '@odere-pro/ui-components-kit-core';
import { contrastRatio } from '../../tokens/src/contrast.ts';
import { isShipped } from '../build.ts';
import { makeFacts } from './build.ts';
import { adviceProblems, isClient, slotsOf, type Sources } from './component.ts';
import { patternPage, patternProblems } from './pattern.ts';
import { WORDS, reactWords } from './react-words.ts';
import { browserNames, serverNames } from './server-parts.ts';
import { isInternal, plain } from './text.ts';
import { themeData } from './theme.ts';

const { files, problems } = makeFacts('1.2.3');
const contracts: readonly Contract[] = [...components, ...layouts, ...agentParts];
const root = fileURLToPath(new URL('../../..', import.meta.url));
const names = contracts.map(({ name }) => name);
const withoutCode = (text: string): string => text.replace(/^```[\s\S]*?^```$/gm, '');
const withoutHeading = (text: string): string[] =>
  text.split('\n').filter((line) => line !== '## Slots');
const sourceOf = (name: string): string =>
  `${root}packages/react/src/components/${name}/${name}.tsx`;
const page = (name: string): string => files.get(name) ?? '';

describe('the facts of this version', () => {
  it('have no problem', () => expect(problems).toEqual([]));

  it('hold a file for each component, each pattern, the theme and the index', () => {
    expect(names.length).toBeGreaterThan(40);
    expect(names.filter((name) => !files.has(`${name}.md`))).toEqual([]);
    expect([...files.keys()].filter((name) => name.startsWith('patterns/'))).toHaveLength(6);
    expect(page('index.md')).toContain('version 1.2.3');
  });

  it('name in the index only files that exist, and each component', () => {
    const listed = [...page('index.md').matchAll(/`([\w/-]+\.md)`/g)].map(([, name]) => name ?? '');
    expect(listed.filter((name) => !files.has(name))).toEqual([]);
    expect(names.filter((name) => !listed.includes(`${name}.md`))).toEqual([]);
  });

  it('compare the components by need in the index, each one 1 time or more', () => {
    const choice = page('index.md').split('## Choose by need')[1]?.split('\n## ')[0] ?? '';
    const used = [...choice.matchAll(/^\| [^|]+ \| (\w+) \| [^|]+ \|$/gm)].map(([, use]) => use);
    expect(names.filter((name) => !used.includes(name))).toEqual([]);
  });

  it('hold the cases of a choice, and each case names files that exist', () => {
    const cases = JSON.parse(page('cases.json')) as { use: string; not: { name: string }[] }[];
    const named = cases.flatMap(({ use, not }) => [use, ...not.map(({ name }) => name)]);
    expect(cases.length).toBeGreaterThan(names.length);
    expect(named.filter((name) => !files.has(`${name}.md`))).toEqual([]);
  });

  it('give each prop of each contract', () => {
    const missing = contracts.flatMap(({ name, props }) =>
      Object.keys(props)
        .filter((prop) => !page(`${name}.md`).includes(`| \`${prop}\` |`))
        .map((prop) => `${name}.${prop}`),
    );
    expect(missing).toEqual([]);
  });

  it('tell how a FilterBar filters a Table with a control in each row', () => {
    for (const name of ['FilterBar.md', 'Table.md', 'patterns/filter-a-table.md'])
      expect(withoutCode(page(name)), name).toContain('<tr data-values="waiting">');
  });

  it('name no other framework, and no way that only a script of a page needs', () => {
    const otherWords =
      /astro|svelte|snippet|set:html|\$state|the build (stops|fails)|build time|\bslots?\b(?!"|: \w+ -->)|formMessages|toastMessages|compose\.set|aura\.set|showResults|closeReviewPanel|setAgentState/i;
    const lines = [...files].flatMap(([name, text]) =>
      withoutHeading(text).flatMap((line) => (otherWords.test(line) ? [`${name}: ${line}`] : [])),
    );
    expect(lines).toEqual([]);
  });

  it('give the import line and the example of each component', () => {
    for (const name of names) {
      const line = `import ${name} from '@odere-pro/ui-components-kit-react/${name}';`;
      expect(page(`${name}.md`), name).toContain(`\`${line}\``);
      expect(page(`${name}.md`).split('```tsx')[1], name).toContain(line);
    }
  });

  it('name each slot as the prop of the component', () => {
    expect(page('Dialog.md')).toContain('\n## Slots\n\n- `children`: ');
    expect(page('Table.md')).toContain('\n## Slots\n\n- `rowsContent`: ');
    expect(page('Markdown.md')).toContain('Write `<!-- slot: orders -->` on its own line');
  });

  it('hold no internal word', () => {
    const lines = [...files].flatMap(([name, text]) =>
      name.endsWith('.md')
        ? withoutCode(text)
            .split('\n')
            .filter(isInternal)
            .map((line) => `${name}: ${line}`)
        : [],
    );
    expect(lines).toEqual([]);
  });
});

describe('the example of a new theme', () => {
  const theme = JSON.parse(page('theme.json')) as ReturnType<typeof themeData>;
  const blocks = (/```css\n([\s\S]*?)```/.exec(page('theme.md'))?.[1] ?? '').split('{').slice(1);
  const values = (text: string | undefined) =>
    Object.fromEntries(
      [...(text ?? '').matchAll(/(--ui-[\w-]+): (#\w+);/g)].map(([, name, value]) => [name, value]),
    );
  const dark = values(blocks[0]);
  const light = { ...dark, ...values(blocks.at(-1)) };

  it.each([
    ['dark', dark],
    ['light', light],
  ] as const)('passes the contrast of each pair that it changes, %s', (mode, changed) => {
    const all = { ...theme.modes[mode], ...changed };
    const pairs = theme.pairs.filter(
      ({ fg, bg }) =>
        typeof bg === 'string' && typeof fg === 'string' && (fg in changed || bg in changed),
    );
    expect(pairs.length).toBeGreaterThan(3);
    const low = pairs.filter(
      ({ fg, bg, need }) => contrastRatio(all[fg as string] ?? '', all[bg as string] ?? '') < need,
    );
    expect(low).toEqual([]);
  });

  it('gives the light mode the same values for the system and the attribute', () =>
    expect(values(blocks.at(-2))).toEqual(values(blocks.at(-1))));
});

describe('an invalid source', () => {
  const contract = components.find(({ name }) => name === 'Kicker') as Contract;
  const sources: Sources = { contract, spec: '', advice: '', source: '<p></p>', example: '' };
  const advice = [
    '---',
    'description: "A label."',
    '---',
    '# Kicker',
    ...['Use it when', 'Use something else when', 'Accessibility', 'Mistakes'].map(
      (title) => `## ${title}\n\n- A line.\n`,
    ),
  ].join('\n');

  it('passes with each section', () => expect(adviceProblems({ ...sources, advice })).toEqual([]));

  it('gives a problem for a missing section, a slot with no line and an internal word', () => {
    const cut = advice.replace('## Mistakes', '## Other').replace('A line.', 'The rule K-3.');
    const source = 'type Own = KickerProps & { icon?: ReactNode };\n';
    const found = adviceProblems({ ...sources, advice: cut, source });
    expect(found.join('\n')).toContain('"Mistakes" is missing');
    expect(found.join('\n')).toContain('"Other" is not known');
    expect(found.join('\n')).toContain('the slots are "icon"');
    expect(found.join('\n')).toContain('an internal word');
  });

  it('gives a problem for a component with no file', () =>
    expect(adviceProblems({ ...sources, advice, source: '' })).toEqual([
      'Kicker: no component in packages/react/src/components/',
    ]));

  it('gives a problem for a pattern with a missing section', () => {
    expect(patternProblems('x', '# Pattern: a page\n')).toHaveLength(6);
    expect(() => patternPage('# Pattern: a page', '`K-3`\n](x)')).toThrow('internal word');
  });

  it('stops when a theme block is missing', () =>
    expect(() => themeData(':root {\n}\n', [])).toThrow('no block'));
});

describe('the clean text', () => {
  it('drops the rule IDs, the links and each internal sentence', () => {
    expect(plain('It has a line (K-3). The owner chose it. See [Table](Table.md).')).toBe(
      'It has a line. See Table.',
    );
  });

  it('finds the slots of a component, and no slot of its inner parts', () => {
    const source = [
      'type Own = CardProps & {',
      '  children?: ReactNode;',
      '  actions?: ReactNode;',
      '};',
      'type Part = { left?: ReactNode };',
    ].join('\n');
    expect(slotsOf(source)).toEqual(['actions', 'children']);
    expect(slotsOf('type Own = { card?: (item: Item) => ReactNode };')).toEqual(['card']);
    expect(slotsOf('type CardProps = ContractProps;')).toEqual([]);
  });

  it('turns the words of a slot and of the build into the words of React', () => {
    expect(reactWords('- `default`: the text. Put it in the left slot. The build stops.')).toBe(
      '- `children`: the text. Put it in the prop `left`. The component throws an error.',
    );
  });

  it('tells where the script of the side columns goes, and points at a section of the page', () => {
    for (const text of [page('Frame.md'), page('DocLayout.md')]) {
      expect(text).toContain('__html: sideColumns.prePaint');
      expect(text).toContain('on the `html` element');
      expect(text).toContain('collapse each side column.');
      expect(text).toContain('(see "Needs")');
      expect(text).not.toContain('Side controls');
    }
  });

  it('holds no rule for a text that no source has', () => {
    const text = globSync('{specs,packages/core/advice,docs/patterns}/*.md', { cwd: root })
      .map((file) => readFileSync(`${root}${file}`, 'utf8'))
      .join('\n');
    expect(WORDS.filter(([from]) => text.match(from) === null).map(String)).toEqual([]);
  });
});

describe('the ways of React', () => {
  it('names the props of each form control, with the type of its value', () => {
    const rows = names.flatMap((name) => {
      const [, first, type] =
        /\| `(default\w+)` \|.*\n\| `onChange` \| `\(event, value: (.+)\) => void`/.exec(
          page(`${name}.md`),
        ) ?? [];
      return first === undefined ? [] : [`${name} ${first} ${String(type)}`];
    });
    expect(rows.sort()).toEqual([
      'Autocomplete defaultValue string',
      'Checkbox defaultChecked boolean',
      'CheckboxGroup defaultValues string[]',
      'Field defaultValue string',
      'MultiSelect defaultValues string[]',
      'Option defaultChecked boolean',
      'OptionGroup defaultValue string',
      'Select defaultValue string',
      'Slider defaultValue number',
      'TextArea defaultValue string',
    ]);
    const held = names.filter((name) => /With `onChange`, your state/.test(page(`${name}.md`)));
    expect(held.sort()).toEqual(rows.map((row) => row.split(' ')[0]));
  });

  it('names the prop of each event', () => {
    const mixed = names.flatMap((name) => {
      const source = readFileSync(sourceOf(name), 'utf8');
      const hasTable = page(`${name}.md`).includes('\n## Events\n');
      return hasTable === source.includes('EventProps<') ? [] : [name];
    });
    expect(mixed).toEqual([]);
    expect(page('Dialog.md')).toContain('| `confirm` | `onConfirm` | None |');
    expect(page('Menu.md')).toContain('| `choose` | `onChoose` | `{ value }` |');
  });

  it('tells which components run on the server, and those use nothing of the browser', () => {
    const shared = names.filter((name) =>
      page(`${name}.md`).includes('This is a Shared Component'),
    );
    const marked = names.filter((name) => isClient(readFileSync(sourceOf(name), 'utf8')));
    expect([...shared, ...marked].sort()).toEqual([...names].sort());
    const allowed = serverNames(`${root}packages/react`);
    expect(allowed.has('useId')).toBe(true);
    expect(allowed.has('useState')).toBe(false);
    expect(shared.flatMap((name) => browserNames(sourceOf(name), allowed))).toEqual([]);
    expect(browserNames(`${root}packages/react/src/use-root.ts`, allowed)).toHaveLength(2);
  });
});

describe('the package', () => {
  it('ships the components, and no story, test or example screen', () => {
    expect(['index.ts', 'components/Card/Card.tsx'].filter(isShipped)).toHaveLength(2);
    const own = ['components/Card/Card.stories.ts', 'components/Card/Card.test.ts', 'test/page.ts'];
    expect([...own, 'screens/orders', 'guide', 'compositions'].filter(isShipped)).toEqual([]);
  });
});
