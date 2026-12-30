import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { progressBar } from '@odere-pro/ui-components-kit-core';
import ProgressBar from './ProgressBar.astro';
import * as stories from './ProgressBar.stories.ts';

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(ProgressBar, { props: { ...props } });
  const bar = /<progress[^>]*>/.exec(html)?.[0] ?? '';
  const root = /<div[^>]*>/.exec(html)?.[0] ?? '';
  return { html, bar, root };
};

describe('W22-3 ProgressBar renders a native progress with a visible label', () => {
  it('writes the label for the bar, with an id from the core helper', async () => {
    const { html, bar } = await render(progressBar.fixtures.empty);
    const id = /\sid="([^"]+)"/.exec(bar)?.[1];
    expect(id).toMatch(/^ui-progress-bar-bar-/);
    expect(html).toContain(`<label for="${id}">Read so far</label>`);
  });

  it('writes value, max and aria-valuetext with no template', async () => {
    const { bar, html, root } = await render(progressBar.fixtures.full);
    expect(bar).toContain('value="100"');
    expect(bar).toContain('max="100"');
    expect(bar).toContain('aria-valuetext="100%"');
    expect(html).toMatch(/<span aria-hidden="true" data-ui-progress-text>100%<\/span>/);
    expect(root).toContain('class="ui-progress-bar"');
    expect(root).not.toContain('data-ui-progress');
  });

  it('starts a bar with a template at 0 and fills the template with 0', async () => {
    const { bar, html, root } = await render(progressBar.fixtures.long);
    expect(bar).toContain('value="0"');
    expect(bar).toContain('max="8"');
    expect(bar).toContain('aria-valuetext="0% of the long guide"');
    expect(html).toContain('>0% of the long guide</span>');
    expect(root).toMatch(/data-ui-progress(="")?[\s>]/);
    expect(root).toContain('data-text="{percent}% of the long guide"');
  });

  it('keeps the value between 0 and max', async () => {
    expect((await render({ value: 140, label: 'Read', text: '100%' })).bar).toContain(
      'value="100"',
    );
    expect((await render({ value: -5, label: 'Read', text: '0%' })).bar).toContain('value="0"');
  });

  it('writes the look on the root, and plain with no variant', async () => {
    expect((await render(progressBar.fixtures.empty)).root).toContain('data-variant="plain"');
    expect((await render(progressBar.fixtures.dotted)).root).toContain('data-variant="dotted"');
  });

  it('writes the detail 1 time as plain text, with no link from the bar', async () => {
    const { html, bar } = await render(progressBar.fixtures.dotted);
    expect(html.match(/Part 2 of 9/g)).toHaveLength(1);
    expect(html).toMatch(/<\/span>\s*<p>Part 2 of 9<\/p>/);
    expect(bar).toContain('aria-valuetext="11%"');
    expect(bar).not.toContain('aria-describedby');
    expect((await render(progressBar.fixtures.empty)).html).not.toContain('<p>');
  });

  it('writes the detail as it is, and its template for scrollspy', async () => {
    const { html } = await render(progressBar.fixtures.dottedLong);
    const line = /<p([^>]*)>([^<]*)<\/p>/.exec(html);
    expect(line?.[2]).toBe('Part 1 of the long guide, which has 9 parts');
    expect(line?.[1]).toContain('data-ui-counter');
    expect(line?.[1]).toContain(
      'data-text="Part {part} of the long guide, which has {total} parts"',
    );
  });

  it('LD-7 gives scrollspy the text for the area before the first part', async () => {
    const { html } = await render(progressBar.fixtures.dottedStart);
    expect(html).toMatch(/<p[^>]*data-start="Start"[^>]*>\s*Start\s*<\/p>/);
    expect((await render(progressBar.fixtures.dottedLong)).html).not.toContain('data-start');
  });

  it('marks no detail for scrollspy with no detail template', async () => {
    expect((await render(progressBar.fixtures.dotted)).html).not.toContain('data-ui-counter');
  });

  it('writes no style attribute and no inline handler', async () => {
    for (const fixture of Object.values(progressBar.fixtures))
      expect((await render(fixture)).html).not.toMatch(/\sstyle=|\son\w+=/);
  });

  it('refuses a bad max, a NaN value and an empty label', async () => {
    await expect(render({ value: 1, max: 0, label: 'Read', text: '1' })).rejects.toThrow(/max: 0/);
    await expect(render({ value: Number.NaN, label: 'Read', text: '1' })).rejects.toThrow(
      /value: a bar with a known end needs a number/,
    );
    await expect(render({ value: 1, label: '', text: '1' })).rejects.toThrow(
      /label: the text is empty/,
    );
  });
});

describe('W22-3 the ProgressBar stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, fixture] of Object.entries(progressBar.fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args, name).toEqual(fixture);
    }
  });
});
