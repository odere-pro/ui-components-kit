import type { Component } from 'svelte';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { renderHtml } from '../test/render-html.ts';
import { agentParts, components, layouts, type Contract } from '@odere-pro/ui-components-kit-core';

type SveltePart = Component<Record<string, unknown>>;

const files = import.meta.glob<{ default: SveltePart }>('./*/*.svelte', { eager: true });
const contracts: readonly Contract[] = [...components, ...layouts, ...agentParts];
const specs = new URL('../../../../specs/', import.meta.url);
const slots = Object.fromEntries(
  ['default', 'actions', 'icon', 'buttonIcon', 'buttonsContent', 'end'].map((name) => [
    name,
    `<i>${name}</i>`,
  ]),
);

const cellsOf = (row: string) =>
  row
    .split('|')
    .slice(1, -1)
    .map((cell) => cell.trim());

const partsOf = (name: string) => {
  const spec = readFileSync(new URL(`${name}.md`, specs), 'utf8');
  const anatomy = spec.split(/^## /m).find((section) => section.startsWith('Anatomy')) ?? '';
  const [head = '', , ...rows] = anatomy.split('\n').filter((line) => line.startsWith('|'));
  const column = cellsOf(head).indexOf('`data-part`');
  if (column < 0) return [];
  return rows.flatMap((row) => {
    const cell = cellsOf(row)[column] ?? '';
    return /^`[a-z-]+`(, `[a-z-]+`)*$/.test(cell) && !cell.includes('`data-')
      ? [...cell.matchAll(/`([a-z-]+)`/g)].map((match) => match[1] ?? '')
      : [];
  });
};

const cases = contracts
  .map(({ name, fixtures }) => ({ name, fixtures, parts: partsOf(name) }))
  .filter(({ parts }) => parts.length > 0);

describe('H-4 each component renders the `data-part` names of its spec', () => {
  it('reads the names of the specs', () => {
    expect(cases.length).toBeGreaterThanOrEqual(14);
  });

  it.each(cases)('$name', async ({ name, fixtures, parts }) => {
    const component = files[`./${name}/${name}.svelte`]?.default;
    if (component === undefined) throw new Error(`No component for ${name}`);
    const pages = await Promise.all(
      Object.values(fixtures).map((props) => renderHtml(component, { props: { ...props }, slots })),
    );
    const missing = parts.filter(
      (part) => !pages.some((html) => html.includes(`data-part="${part}"`)),
    );
    expect(missing).toEqual([]);
    if (parts.includes('root')) {
      for (const html of pages) expect(html).toMatch(/^\s*<[a-z]+[^>]* data-part="root"/);
    }
  });
});
