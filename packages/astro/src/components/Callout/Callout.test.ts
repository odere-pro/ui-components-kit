import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { callout, calloutIcons } from '@odere-pro/ui-components-kit-core';
import {
  checkmark16,
  errorCircle16,
  info16,
  questionCircle16,
  warning16,
} from '@odere-pro/ui-components-kit-icons';
import Callout from './Callout.astro';
import * as stories from './Callout.stories.ts';

const render = async (props: object, slot = '') => {
  const container = await AstroContainer.create();
  return container.renderToString(Callout, { props: { ...props }, slots: { default: slot } });
};

describe('Callout renders a note with an icon and a word', () => {
  it('takes its name from its word and shows its content after it', async () => {
    const html = await render(callout.fixtures.default, '<p>Text</p>');
    const id = /aria-labelledby="([^"]+)"/.exec(html)?.[1];
    expect(html).toContain(
      `<div class="ui-callout" role="note" aria-labelledby="${id}"><p>${info16}<span id="${id}">Note</span></p><p>Text</p></div>`,
    );
  });

  it('draws one icon for each value', async () => {
    const drawings = [info16, checkmark16, warning16, errorCircle16, questionCircle16];
    for (const [index, icon] of calloutIcons.entries())
      expect(await render({ label: 'Word', icon })).toContain(drawings[index]);
  });

  it('refuses an empty word and an icon that it does not know', async () => {
    await expect(render({ label: '' })).rejects.toThrow('Callout: label: the text is empty');
    await expect(render({ label: 'A', icon: 'star' })).rejects.toThrow('icon: star is not one of');
  });
});

describe('the stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, fixture] of Object.entries(callout.fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args, name).toMatchObject(fixture);
    }
  });
});
