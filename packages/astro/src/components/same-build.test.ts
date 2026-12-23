import { expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { agentParts, components, layouts, type Contract } from '@odere-pro/core';

type AstroComponent = Parameters<AstroContainer['renderToString']>[0];

const contracts: readonly Contract[] = [...components, ...layouts, ...agentParts];
const files = import.meta.glob<{ default: AstroComponent }>('./*/*.astro', { eager: true });

const PART_ID = /^ui(-[a-z]+)+-[0-9a-z]{1,4}(-\d+(-word)?)?$/;

const madeIds = (html: string): string[] =>
  [...html.matchAll(/\sid="(ui-[^"]+)"/g)].map((match) => match[1] ?? '');

const withPlaces = (html: string): string =>
  madeIds(html).reduce(
    (text, id, place) => text.replace(new RegExp(`${id}(?=["\\s)])`, 'g'), `id-${place}`),
    html,
  );

it.each(contracts.map((contract) => [contract.name, contract] as const))(
  'M-4 %s: takes each id from the counter of partId, so 2 builds give the same HTML',
  async (name, { fixtures }) => {
    const file = files[`./${name}/${name}.astro`];
    if (file === undefined) throw new Error(`${name}: no component`);
    const container = await AstroContainer.create();
    const build = () => container.renderToString(file.default, { props: { ...fixtures.default } });
    const [first, second] = [await build(), await build()];
    for (const id of madeIds(first)) expect(id).toMatch(PART_ID);
    expect(withPlaces(first)).toBe(withPlaces(second));
  },
);
