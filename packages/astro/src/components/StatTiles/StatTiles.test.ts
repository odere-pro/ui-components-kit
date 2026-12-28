import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { statTiles } from '@odere-pro/ui-components-kit-core';
import StatTiles from './StatTiles.astro';
import * as stories from './stories/StatTiles.stories.ts';

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  return container.renderToString(StatTiles, { props: { ...props } });
};

describe('W22-4 StatTiles renders a description list of tiles', () => {
  it('writes one dl with one div for each tile', async () => {
    const html = await render(statTiles.fixtures.default);
    expect(html).toMatch(/^<dl class="ui-stat-tiles" data-part="root">/);
    expect(html.match(/<div data-part="tile">/g)).toHaveLength(2);
    expect((await render(statTiles.fixtures.long)).match(/<div data-part="tile">/g)).toHaveLength(
      6,
    );
  });

  it('writes the name in dt and the value, the detail and the base in dd, in order', async () => {
    const html = await render(statTiles.fixtures.default);
    const [tile] = statTiles.fixtures.default.tiles;
    expect(html).toContain(
      `<div data-part="tile"><dt data-part="name">${tile?.name}</dt><dd data-part="value">${tile?.value}</dd><dd data-part="detail">${tile?.detail}</dd><dd data-part="base">${tile?.base}</dd></div>`,
    );
  });

  it('S-1 writes a tile with a name and a value only', async () => {
    const html = await render(statTiles.fixtures.short);
    expect(html).toContain(
      '<div data-part="tile"><dt data-part="name">Runs</dt><dd data-part="value">2,140</dd></div>',
    );
    expect(html).not.toMatch(/data-part="(detail|base)"/);
  });

  it('writes the base without the detail', async () => {
    const html = await render({ tiles: [{ name: 'n', value: '1', base: 'b' }] });
    expect(html).toContain('<dd data-part="value">1</dd><dd data-part="base">b</dd></div>');
  });

  it('Q-13 writes the verdict as a Badge in a dd between the value and the detail', async () => {
    const verdict = { label: 'Goal not met', tone: 'fail' };
    const html = await render({ tiles: [{ name: 'n', value: '1', detail: 'd', verdict }] });
    expect(html).toMatch(
      /<dd data-part="value">1<\/dd><dd data-part="verdict"><span class="ui-badge" data-tone="fail">\s*<span aria-hidden="true"><\/span>\s*<span>Goal not met<\/span>\s*<\/span><\/dd><dd data-part="detail">d<\/dd>/,
    );
    expect(await render(statTiles.fixtures.default)).not.toContain('data-part="verdict"');
  });

  it('renders nothing for an empty tiles array (StatTiles Q-9)', async () => {
    expect((await render({ tiles: [] })).trim()).toBe('');
  });

  it('writes no style attribute, no inline handler and no ARIA attribute', async () => {
    for (const fixture of Object.values(statTiles.fixtures))
      expect(
        (await render(fixture)).replaceAll('<span aria-hidden="true"></span>', ''),
      ).not.toMatch(/\sstyle=|\son\w+=|\saria-|\srole=/);
  });

  it('refuses a tile with an empty name or value', async () => {
    await expect(
      render({ tiles: [{ name: ' ', value: '', detail: 'd', base: 'b' }] }),
    ).rejects.toThrow(/tiles\[0\]\.name: the text is empty; tiles\[0\]\.value: the text is empty/);
  });
});

describe('W22-4 the StatTiles stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, fixture] of Object.entries(statTiles.fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args, name).toEqual(fixture);
    }
  });
});
