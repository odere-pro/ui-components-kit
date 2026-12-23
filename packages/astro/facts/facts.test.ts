import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import type { AstroComponentFactory } from 'astro/runtime/server/index.js';
import { describe, expect, it } from 'vitest';
import { agentParts, components, layouts, type Contract } from '@odere-pro/core';
import { makeFacts } from './build.ts';
import { adviceProblems, slotsOf, type Sources } from './component.ts';
import { patternPage, patternProblems } from './pattern.ts';
import { isInternal, plain } from './text.ts';
import { themeData } from './theme.ts';

const { files, problems } = makeFacts('1.2.3');
const contracts: readonly Contract[] = [...components, ...layouts, ...agentParts];
const names = contracts.map(({ name }) => name);
const withoutCode = (text: string): string => text.replace(/^```[\s\S]*?^```$/gm, '');
const page = (name: string): string => files.get(name) ?? '';

const examples = Object.entries(
  import.meta.glob<{ default: AstroComponentFactory }>('../examples/**/*.astro', { eager: true }),
);

describe('the facts of this version', () => {
  it('have no problem', () => expect(problems).toEqual([]));

  it('hold a file for each component, each pattern, the theme and the index', () => {
    expect(names.length).toBeGreaterThan(40);
    expect(names.filter((name) => !files.has(`${name}.md`))).toEqual([]);
    expect([...files.keys()].filter((name) => name.startsWith('patterns/'))).toHaveLength(5);
    expect(page('index.md')).toContain('version 1.2.3');
  });

  it('name in the index only files that exist, and each component', () => {
    const listed = [...page('index.md').matchAll(/`([\w/-]+\.md)`/g)].map(([, name]) => name ?? '');
    expect(listed.filter((name) => !files.has(name))).toEqual([]);
    expect(names.filter((name) => !listed.includes(`${name}.md`))).toEqual([]);
  });

  it('give each prop of each contract', () => {
    const missing = contracts.flatMap(({ name, props }) =>
      Object.keys(props)
        .filter((prop) => !page(`${name}.md`).includes(`| \`${prop}\` |`))
        .map((prop) => `${name}.${prop}`),
    );
    expect(missing).toEqual([]);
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

describe('the examples', () => {
  it.each(examples)('%s renders', async (path, module) => {
    const container = await AstroContainer.create();
    const partial = !path.includes('/patterns/');
    const html = await container.renderToString(module.default, { partial });
    expect(html).toContain('ui-');
  });
});

describe('a wrong source', () => {
  const contract = components.find(({ name }) => name === 'Kicker') as Contract;
  const sources: Sources = { contract, spec: '', advice: '', source: '', example: '' };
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
    const found = adviceProblems({ ...sources, advice: cut, source: '<slot name="icon" />' });
    expect(found.join('\n')).toContain('"Mistakes" is missing');
    expect(found.join('\n')).toContain('"Other" is not known');
    expect(found.join('\n')).toContain('the slots are "icon"');
    expect(found.join('\n')).toContain('an internal word');
  });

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

  it('finds a slot in the markup and a slot that the code renders', () => {
    const source = 'Astro.slots.render(\'right\') <slot /> <slot name="left" />';
    expect(slotsOf(source)).toEqual(['default', 'left', 'right']);
  });
});
