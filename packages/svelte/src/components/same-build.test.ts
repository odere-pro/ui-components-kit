import type { Component } from 'svelte';
import { expect, it } from 'vitest';
import { renderHtml } from '../test/render-html.ts';
import { agentParts, components, layouts, type Contract } from '@odere-pro/ui-components-kit-core';
import { madeIds, withPlaces } from '../test/made-ids.ts';

type SveltePart = Component<Record<string, unknown>>;

const contracts: readonly Contract[] = [...components, ...layouts, ...agentParts];
const files = import.meta.glob<{ default: SveltePart }>('./*/*.svelte', { eager: true });

const PART_ID = /^ui(-[a-z]+)+-[0-9a-z]{1,4}(-\d+(-word)?)?$/;

it.each(contracts.map((contract) => [contract.name, contract] as const))(
  'M-4 %s: takes each id from the counter of partId, so 2 builds give the same HTML',
  async (name, { fixtures }) => {
    const file = files[`./${name}/${name}.svelte`];
    if (file === undefined) throw new Error(`${name}: no component`);
    const build = () => renderHtml(file.default, { props: { ...fixtures.default } });
    const [first, second] = [await build(), await build()];
    for (const id of madeIds(first)) expect(id).toMatch(PART_ID);
    expect(withPlaces(first)).toBe(withPlaces(second));
  },
);
