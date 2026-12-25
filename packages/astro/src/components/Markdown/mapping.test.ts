import { globSync, readFileSync } from 'node:fs';
import { basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { parseMarkdown } from '@odere-pro/ui-components-kit-markdown';
import { describe, expect, it } from 'vitest';
import MarkdownMapping from '../../compositions/markdown-mapping/MarkdownMapping.astro';
import * as stories from '../../compositions/markdown-mapping/MarkdownMapping.stories.ts';
import { mapping, titleOf, type Mapped } from '../../compositions/markdown-mapping/mapping.ts';
import { drawnBy, foundIn } from '../../test/markdown/found.ts';
import { visiblePartsOf } from '../../test/story-groups.ts';

const specs = fileURLToPath(new URL('../../../../../specs/', import.meta.url));
const src = fileURLToPath(new URL('../../', import.meta.url));
const spec = readFileSync(`${specs}Markdown.md`, 'utf8');
const HIDDEN = 'VisuallyHidden';
const entries: readonly Mapped[] = mapping;
const marks: Readonly<Record<string, string>> = {
  Checkbox: 'data-task="done"',
  CopyButton: 'class="ui-copy-button"',
  DataTable: 'class="ui-table"',
  InlineDiff: 'class="ui-inline-diff"',
};
const uses = ['Component', 'Look', 'Page', 'None'];

const rowsOf = (title: string): string[][] => {
  const section = spec.split(/^### /m).find((text) => text.startsWith(title)) ?? '';
  const lines = section.split('\n').filter((line) => line.startsWith('|'));
  return lines.slice(2).map((line) =>
    line
      .split('|')
      .slice(1, -1)
      .map((cell) => cell.trim()),
  );
};

const library = rowsOf('The mapping of the library');
const partsWith = (...wanted: string[]) =>
  library.filter(([, use = '']) => wanted.includes(use)).map(([part = '']) => part);

const sources = Object.fromEntries(
  globSync('{components,markdown,diff,list}/**/*.astro', { cwd: src }).map((file) => [
    file,
    readFileSync(`${src}${file}`, 'utf8'),
  ]),
);

describe('the mapping of the Markdown spec is the mapping of the code', () => {
  it('has 1 row for each spec of the library', () => {
    const names = globSync('*.md', { cwd: specs })
      .map((file) => basename(file, '.md'))
      .filter((name) => !['README', '_template', 'Markdown'].includes(name));
    const rows = library.map(([part]) => part);
    expect(names.length).toBeGreaterThan(50);
    expect(names.filter((name) => !rows.includes(name))).toEqual([]);
    expect(new Set(rows).size).toBe(rows.length);
  });

  it('gives each row a use and a text', () => {
    for (const [part, use = '', text] of library) {
      expect(uses, part).toContain(use);
      expect(text, part).not.toBe('');
    }
  });

  it('names each component that the code draws, and no other', () => {
    const drawn = visiblePartsOf('components/Markdown/Markdown.astro', sources);
    expect(partsWith('Component').sort()).toEqual([...drawn, HIDDEN].sort());
  });

  it('has a row for each node of the tree', () => {
    const nodes = rowsOf('What draws each part').map(([node = '']) => node.replaceAll('`', ''));
    expect([...new Set(nodes)].sort()).toEqual(Object.keys(drawnBy).sort());
  });

  it('shows each mapped part on its own page', () => {
    const shown = entries.filter(({ by }) => by === undefined).map(({ part }) => part);
    const visible = partsWith('Component', 'Look').filter((part) => part !== HIDDEN);
    expect(shown.filter((part) => !partsWith('Page').includes(part)).sort()).toEqual(
      visible.sort(),
    );
  });

  it('has 1 story for each page, in the order of the Markdown names', () => {
    const file = `${src}compositions/markdown-mapping/MarkdownMapping.stories.ts`;
    const order = [...readFileSync(file, 'utf8').matchAll(/^export const (\w+)/gm)];
    expect(order.map(([, name]) => name)).toEqual(entries.map(({ part }) => part));
    const forms = entries.map(({ form }) => form);
    expect(forms).toEqual(forms.toSorted((a, b) => a.localeCompare(b, 'en')));
    const pages = stories as unknown as Record<string, { args: object; name?: string }>;
    for (const entry of entries) {
      expect(pages[entry.part]?.args, entry.part).toEqual({ part: entry.part });
      expect(pages[entry.part]?.name ?? entry.part, entry.part).toBe(titleOf(entry));
    }
  });

  it('has a page for each node type of the tree', () => {
    const types = readFileSync(`${specs}../packages/markdown/src/types.ts`, 'utf8');
    const named = [...types.matchAll(/\btype: ('\w+'(?: \| '\w+')*)/g)].flatMap(([, names = '']) =>
      names.replaceAll("'", '').split(' | '),
    );
    expect(named.length).toBeGreaterThan(20);
    const paged = new Set<string>(entries.flatMap(({ nodes }) => nodes));
    expect(named.filter((type) => !paged.has(type))).toEqual([]);
    expect([...paged].filter((type) => !named.includes(type))).toEqual([]);
  });

  it.each(entries.map((entry) => [entry.part, entry] as const))(
    '%s: its Markdown has each node that the page shows',
    (_, { nodes, source }) => {
      const found = foundIn(parseMarkdown(source)).map(([type]) => type);
      expect(
        nodes.filter((type) => !['text', 'plain'].includes(type) && !found.includes(type)),
      ).toEqual([]);
    },
  );

  it.each(entries.map((entry) => [entry.part, entry] as const))(
    '%s: the page shows its form and its result',
    async (part, entry) => {
      const container = await AstroContainer.create();
      const html = await container.renderToString(MarkdownMapping, { props: { part } });
      const result = html.split('data-result')[1] ?? '';
      expect(html).toContain(`<h1>${titleOf(entry)}</h1>`);
      if (entry.by === undefined)
        expect(result).toContain(marks[part] ?? `class="ui-${part.toLowerCase()}"`);
      for (const name of entry.elements ?? []) expect(html).toContain(`<code>${name}</code>`);
      for (const name of entry.elements ?? []) expect(result).toMatch(new RegExp(`<${name}[ >]`));
    },
  );

  it('shows no front matter, no comment and no tag of the text', async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(MarkdownMapping, { props: { part: 'NotShown' } });
    const result = html.split('data-result')[1] ?? '';
    expect(result).toContain('The store is open from 8:00.');
    expect(result).not.toMatch(/state: draft|Check the times|<b>/);
  });
});
