import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { agentParts, components, layouts, type Contract } from '@odere-pro/ui-components-kit-core';

type AstroComponent = Parameters<AstroContainer['renderToString']>[0];

const files = import.meta.glob<{ default: AstroComponent }>('./*/*.astro', { eager: true });
const contracts: readonly Contract[] = [...components, ...layouts, ...agentParts];
const contractOf = new Map(contracts.map((contract) => [contract.name, contract]));
const parts = Object.entries(files).map(
  ([path, file]) => [path.replace(/^.*\/|\.astro$/g, ''), file.default] as const,
);

const nativeProps = ['id', 'href', 'hidden', 'disabled', 'start', 'open'];

const rootOf = async (component: AstroComponent, props: object): Promise<Map<string, string>> => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(component, { props: { ...props } });
  const tag = /<[a-z][\w-]*((?:\s+[^\s=>]+(?:="[^"]*")?)*)\s*>/.exec(html)?.[1] ?? '';
  const pairs = [...tag.matchAll(/\s([^\s=>]+)(?:="([^"]*)")?/g)];
  const names = pairs.map((pair) => pair[1] ?? '');
  expect(names, 'an attribute shows 2 times').toEqual([...new Set(names)]);
  return new Map(pairs.map((pair) => [pair[1] ?? '', pair[2] ?? '']));
};

const valuesOf = (root: Map<string, string>) =>
  [...root].map(([key, value]) => [
    key,
    ['aria-labelledby', 'aria-describedby'].includes(key)
      ? value.replace(/\w+(?=\s|$)/g, '')
      : value,
  ]);

const fixturesOf = (name: string): [string, object][] =>
  Object.entries(contractOf.get(name)?.fixtures ?? {});

describe('H-3 each component passes the attributes of the page to its root', () => {
  it('finds a component for each contract', () => {
    expect(parts.map(([name]) => name).sort()).toEqual([...contractOf.keys()].sort());
  });

  it.each(parts)(
    '%s: writes class, id, data and ARIA attributes on the root',
    async (name, part) => {
      const takesId = 'id' in (contractOf.get(name)?.props ?? {});
      const page = {
        class: 'mine',
        'data-test': 'x',
        'aria-description': 'More',
        ...(takesId ? {} : { id: 'page-id' }),
      };
      for (const [fixture, props] of fixturesOf(name)) {
        const root = await rootOf(part, { ...props, ...page });
        expect(root.get('class'), fixture).toMatch(
          /^(ui-(autocomplete|disclosure) )?ui-[a-z-]+ mine$/,
        );
        expect(root.get('data-test'), fixture).toBe('x');
        expect(root.get('aria-description'), fixture).toBe('More');
        if (!takesId) expect(root.get('id'), fixture).toBe('page-id');
      }
    },
  );

  it.each(parts)('%s: keeps each attribute that the component sets', async (name, part) => {
    const propNames = Object.keys(contractOf.get(name)?.props ?? {});
    for (const [fixture, props] of fixturesOf(name)) {
      const own = await rootOf(part, props);
      const clash = [...own.keys()].filter((key) => key !== 'class' && !propNames.includes(key));
      const page = Object.fromEntries(clash.map((key) => [key, 'page']));
      const root = await rootOf(part, { ...props, ...page });
      expect(valuesOf(root), fixture).toEqual(valuesOf(own));
    }
  });

  it.each(parts)('%s: writes no prop as an attribute', async (name, part) => {
    const propNames = Object.keys(contractOf.get(name)?.props ?? {});
    for (const [fixture, props] of fixturesOf(name)) {
      const written = [...(await rootOf(part, props)).keys()];
      const leaked = written.filter((key) => propNames.includes(key) && !nativeProps.includes(key));
      expect(leaked, fixture).toEqual([]);
    }
  });
});
