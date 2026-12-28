import { describe, expect, it } from 'vitest';
import { renderHtml, renderOnOnePage } from '../../test/render-html.ts';
import { figure } from '@odere-pro/ui-components-kit-core';
import Figure from './Figure.svelte';
import * as stories from './Figure.stories.ts';

const drawing = '<svg role="img" viewBox="0 0 10 10"><title>The 3 steps</title></svg>';

const render = async (props: object | undefined, slot?: string) => {
  return renderHtml(Figure, {
    props: { ...props },
    slots: slot === undefined ? {} : { default: slot },
  });
};

describe('W22-2 Figure renders a native figure with a picture or a drawing', () => {
  it('writes an img with src and alt, and a figcaption that names the figure', async () => {
    const html = await render(figure.fixtures.default);
    const root = /<figure[^>]*>/.exec(html)?.[0] ?? '';
    expect(root).toContain('class="ui-figure"');
    const id = /aria-labelledby="([^"]+)"/.exec(root)?.[1];
    expect(id).toMatch(/^ui-figure-caption-/);
    expect(html).toContain(`<figcaption id="${id}">Figure 1: the steps.</figcaption>`);
    expect(html).toMatch(/<img src="data:image\/svg\+xml,[^"]+" alt="The steps of one order">/);
  });

  it('gives each Figure its own caption id', async () => {
    const props = figure.fixtures.default;
    const pages = await renderOnOnePage(Figure, [{ props }, { props }]);
    const [first, second] = pages.map((html) => /aria-labelledby="([^"]+)"/.exec(html)?.[1]);
    expect(first).toBeDefined();
    expect(second).toBeDefined();
    expect(first).not.toBe(second);
  });

  it('writes no figcaption and no aria-labelledby with no caption', async () => {
    const html = await render(figure.fixtures.noCaption);
    expect(html).not.toContain('figcaption');
    expect(html).not.toContain('aria-labelledby');
  });

  it('writes an empty alt for a decorative picture', async () => {
    const html = await render({ src: 'a.png', alt: '', caption: 'Figure 4.' });
    expect(html).toMatch(/<img src="a\.png" alt(="")?>/);
  });

  it('renders the slot and no img when src has no value', async () => {
    const html = await render({ caption: 'Figure 3: the 3 steps.' }, drawing);
    expect(html).toContain(drawing);
    expect(html).not.toContain('<img');
    expect(html).not.toMatch(/\salt=/);
  });

  it('does not render the slot when src has a value', async () => {
    expect(await render(figure.fixtures.default, drawing)).not.toContain('<svg');
  });

  it('writes no style attribute and no inline handler', async () => {
    for (const fixture of Object.values(figure.fixtures))
      expect(await render(fixture)).not.toMatch(/\sstyle=|\son\w+=/);
  });

  it('Q-9 writes the open button, hidden, and an empty window with the name of the caption', async () => {
    const caption = 'Figure 3: the 3 steps.';
    const props = { caption, openLabel: 'Open large', closeLabel: 'Close' };
    const html = await render(props, drawing);
    expect(html.split(drawing)).toHaveLength(2);
    expect(html.indexOf(drawing)).toBeLessThan(html.indexOf('<figcaption'));
    const button = /<button[^>]*data-part="open"[^>]*>/.exec(html)?.[0] ?? '';
    expect(button).toMatch(/\shidden/);
    expect(button).toContain('aria-haspopup="dialog"');
    const layer = /<dialog[^>]*>/.exec(html)?.[0] ?? '';
    expect(layer).toContain(`aria-label="${caption}"`);
    expect(layer).not.toMatch(/\sopen/);
    expect(html).toContain('<div data-part="view"></div>');
    expect(html).not.toMatch(/\sstyle=|\son\w+=/);
  });

  it('Q-10 puts a wide drawing in a group that takes the focus and has the name of the caption', async () => {
    const html = await render({ caption: 'Figure 3: the 3 steps.', wide: true }, drawing);
    const box = /<div[^>]*data-part="scroll-box"[^>]*>/.exec(html)?.[0] ?? '';
    for (const text of ['role="group"', 'tabindex="0"', 'aria-label="Figure 3: the 3 steps."'])
      expect(box).toContain(text);
    expect(html).not.toMatch(/<dialog|<button/);
  });

  it('adds no box, no button and no window with neither prop', async () => {
    const html = await render({ caption: 'Figure 3.', closeLabel: 'Close', wide: false }, drawing);
    expect(html).not.toMatch(/<div|<dialog|<button|data-ui-figure/);
  });

  it('refuses openLabel with no caption', async () => {
    await expect(render({ openLabel: 'Open large', closeLabel: 'Close' })).rejects.toThrow(
      /Figure: caption: a Figure with openLabel needs a caption/,
    );
  });

  it('refuses a picture from src with no alt', async () => {
    await expect(render({ src: 'a.png' })).rejects.toThrow(/picture from src needs alt text/);
  });
});

describe('W22-2 the Figure stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, fixture] of Object.entries(figure.fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args, name).toEqual(fixture);
    }
  });
});
