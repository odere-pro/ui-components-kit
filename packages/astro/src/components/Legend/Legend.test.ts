import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { legend } from '@odere-pro/ui-components-kit-core';
import Legend from './Legend.astro';
import * as stories from './Legend.stories.ts';

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  return container.renderToString(Legend, { props: { ...props } });
};

const keysOf = (html: string): string[] =>
  [...html.matchAll(/<span data-key="([\w-]+)" aria-hidden="true"><\/span>/g)].map(
    (m) => m[1] ?? '',
  );

describe('W22-L2 Legend renders a native list of keys', () => {
  it('writes one ul with the list role and one li for each item', async () => {
    const html = await render(legend.fixtures.series);
    expect(html).toMatch(/<ul class="ui-legend" role="list"[^>]*>/);
    expect(html.match(/<li>/g)).toHaveLength(3);
  });

  it('writes a hidden mark with data-key, then the label, in the order of items', async () => {
    const html = await render(legend.fixtures.series);
    expect(keysOf(html)).toEqual(['s1', 's2', 'measured']);
    expect(html).toMatch(
      /<li><span data-key="s1" aria-hidden="true"><\/span><span>Fetch<\/span><\/li>/,
    );
  });

  it('writes each of the 9 keys of the fixture long', async () => {
    const html = await render(legend.fixtures.long);
    expect(keysOf(html)).toEqual([
      's1',
      's2',
      's3',
      's4',
      's5',
      's6',
      'context',
      'measured',
      'target',
    ]);
  });

  it('writes no style attribute and no inline handler', async () => {
    for (const fixture of Object.values(legend.fixtures)) {
      const html = await render(fixture);
      expect(html).not.toMatch(/\sstyle=|\son\w+=/);
    }
  });

  it('refuses an empty list, an empty label and a label used 2 times', async () => {
    await expect(render({ items: [] })).rejects.toThrow(/Legend: items: the Legend has no key/);
    await expect(render({ items: [{ key: 's1', label: '' }] })).rejects.toThrow(
      /items\[0\]\.label: the text is empty/,
    );
    const twice = [
      { key: 's1', label: 'Fetch' },
      { key: 's2', label: 'Fetch' },
    ];
    await expect(render({ items: twice })).rejects.toThrow(/another key has the label "Fetch"/);
  });
});

describe('W22-L2 the stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, fixture] of Object.entries(legend.fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args, name).toEqual(fixture);
    }
  });
});
