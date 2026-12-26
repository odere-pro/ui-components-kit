import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { diagram } from '@odere-pro/ui-components-kit-core';
import Diagram from './Diagram.astro';
import * as stories from './Diagram.stories.ts';

const { default: first } = diagram.fixtures;

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  return container.renderToString(Diagram, { props: { ...props } });
};
const renderTwo = async (props: object) => [await render(props), await render(props)];

describe('DG-7 Diagram draws an SVG in the colours of the mode', () => {
  it('writes an inline svg in a figure, with a role for each colour and no colour value', async () => {
    const html = await render(first);
    expect(html).toMatch(/<figure[^>]*class="ui-figure"/);
    expect(html).toMatch(/<svg[^>]*class="ui-diagram"/);
    expect(html).toContain('viewBox="0 0 460 140"');
    expect(html).toContain('data-fill="pass-wash" data-stroke="pass"');
    expect(html).not.toMatch(/="#[0-9a-f]{6}"/i);
    expect(html).not.toContain('<img');
  });

  it('keeps the capitals of the SVG names, so an arrow has its size', async () => {
    const html = await render(first);
    expect(html).toMatch(/<marker[^>]* refX="9"[^>]* markerWidth="7"/);
  });

  it('writes the caption as the name of the figure, and none with no caption', async () => {
    expect(await render(first)).toContain('>Figure 1: the steps of one order.</figcaption>');
    expect(await render(diagram.fixtures.noCaption)).not.toContain('figcaption');
  });

  it('gives 2 drawings on a page different ids, and each arrow its own head', async () => {
    const ids = (await renderTwo(first)).map((html) => /<marker[^>]* id="([^"]+)"/.exec(html)?.[1]);
    expect(ids[0]).toBeDefined();
    expect(ids[0]).not.toBe(ids[1]);
    expect(await render(first)).toMatch(/marker-end="url\(#ui-diagram-drawing-[\w-]+-0\)"/);
  });

  it('passes id and class to the figure', async () => {
    const html = await render({ ...first, id: 'steps', class: 'wide' });
    expect(/<figure[^>]*>/.exec(html)?.[0]).toMatch(/(?=.*id="steps")(?=.*class="ui-figure wide")/);
  });

  it('writes no style attribute and no inline handler', async () => {
    for (const fixture of Object.values(diagram.fixtures))
      expect(await render(fixture)).not.toMatch(/\sstyle=|\son\w+=/);
  });

  it('stops the build for a colour with no role, and for a script in the drawing', async () => {
    await expect(render({ ...first, colours: { '#111111': 'text' } })).rejects.toThrow(
      /Diagram: svg: the colour #\w+ has no role in colours/,
    );
    const svg = first.svg.replace('</svg>', '<script>1</script></svg>');
    await expect(render({ ...first, svg })).rejects.toThrow(/the element script is not permitted/);
  });
});

describe('DG-7 the Diagram stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, fixture] of Object.entries(diagram.fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args, name).toEqual(fixture);
    }
  });
});
