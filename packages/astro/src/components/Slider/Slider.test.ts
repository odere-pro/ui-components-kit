import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { slider } from '@odere-pro/ui-components-kit-core';
import Slider from './Slider.astro';
import * as stories from './Slider.stories.ts';
import { expectStories, idOf } from '../../test/render.ts';

const { fixtures } = slider;

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  return container.renderToString(Slider, { props: { ...props } });
};

const controlOf = (html: string) => /<input[^>]*>/.exec(html)?.[0] ?? '';

describe('K-4 Slider renders a label, the value and a native range input', () => {
  it('ties the label, the value and the help text to the control', async () => {
    const html = await render(fixtures.default);
    const id = idOf(html, 'control');
    expect(html).toContain(`for="${id}">Agents at the same time</label>`);
    expect(html).toMatch(new RegExp(`<output[^>]* for="${id}"[^>]*>4</output>`));
    expect(controlOf(html)).toContain('type="range" name="agents" value="4" min="1" max="8"');
    expect(controlOf(html)).toContain(`aria-describedby="${idOf(html, 'help')}"`);
    expect(controlOf(html)).not.toContain('aria-valuetext');
  });

  it('gives the first text of the value with no script, and does not say it 2 times', async () => {
    const html = await render(fixtures.valueLabel);
    expect(html).toMatch(/<output[^>]* aria-live="off"[^>]*>25% of the orders<\/output>/);
    expect(controlOf(html)).toContain('aria-valuetext="25% of the orders"');
    expect(html).toContain('data-ui-value-label="{value}% of the orders"');
  });

  it('writes the limits of a scale from 0 to 100 when the page gives none', async () => {
    const html = await render(fixtures.disabled);
    expect(controlOf(html)).toContain('min="0" max="100" step="1"');
    expect(controlOf(html)).toMatch(/\sdisabled[\s>=]/);
    expect(controlOf(await render(fixtures.default))).not.toMatch(/\sdisabled[\s>=]/);
  });

  it('stops the build for a value that is not on the scale', async () => {
    await expect(render({ ...fixtures.default, value: 9 })).rejects.toThrow(
      'Slider: value: 9 is not from 1 to 8',
    );
  });

  it('writes no style attribute and no inline handler', async () => {
    for (const fixture of Object.values(fixtures))
      expect(await render(fixture)).not.toMatch(/\sstyle=|\son\w+=/);
  });
});

expectStories(stories, fixtures);
