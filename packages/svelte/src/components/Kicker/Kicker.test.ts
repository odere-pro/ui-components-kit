import { describe, expect, it } from 'vitest';
import { renderHtml } from '../../test/render-html.ts';
import { kicker } from '@odere-pro/ui-components-kit-core';
import Kicker from './Kicker.svelte';
import * as stories from './Kicker.stories.ts';

const render = async (props: object | undefined) => {
  return renderHtml(Kicker, { props: { ...props } });
};

describe('W21-10 Kicker renders one p with its text', () => {
  it('writes the class and the text, and no style or handler', async () => {
    const html = await render(kicker.fixtures.default);
    expect(html).toBe('<p class="ui-kicker">Part 1</p>');
  });

  it('refuses an empty text', async () => {
    await expect(render({ text: ' ' })).rejects.toThrow(/text: the text is empty/);
  });
});

describe('W21-10 the stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, fixture] of Object.entries(kicker.fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args, name).toEqual(fixture);
    }
  });
});
