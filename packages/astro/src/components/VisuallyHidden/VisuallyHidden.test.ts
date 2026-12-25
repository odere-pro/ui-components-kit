import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { visuallyHidden } from '@odere-pro/ui-components-kit-core';
import VisuallyHidden from './VisuallyHidden.astro';
import * as stories from './VisuallyHidden.stories.ts';

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  return container.renderToString(VisuallyHidden, { props: { ...props } });
};

describe('W21-10 VisuallyHidden renders one span with its text', () => {
  it('writes the class and the text, and no style or handler', async () => {
    const html = await render(visuallyHidden.fixtures.default);
    expect(html).toBe('<span class="ui-visually-hidden">Opens in a new tab</span>');
  });

  it('writes an empty span for an empty text, as the live region of a CopyButton needs', async () => {
    expect(await render({ text: '' })).toBe('<span class="ui-visually-hidden"></span>');
  });
});

describe('W21-10 the stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, fixture] of Object.entries(visuallyHidden.fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args, name).toEqual(fixture);
    }
  });
});
