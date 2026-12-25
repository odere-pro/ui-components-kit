import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { buttonGroup } from '@odere-pro/ui-components-kit-core';
import ButtonGroup from './ButtonGroup.astro';
import * as stories from './stories/ButtonGroup.stories.ts';

const { fixtures } = buttonGroup;

const render = async (props: object) => {
  const container = await AstroContainer.create();
  return container.renderToString(ButtonGroup, {
    props: { ...props },
    slots: { default: '<button type="button">Copy</button>' },
  });
};

describe('ButtonGroup renders a named group around its slot', () => {
  it('writes the role, the name and the content of the slot, and no tab stop of its own', async () => {
    const html = await render(fixtures.default);
    expect(html).toMatch(
      /<div class="ui-button-group" data-part="root" role="group" aria-label="Actions of the report"><button type="button">Copy<\/button><\/div>/,
    );
    expect(html).not.toContain('tabindex');
  });

  it('refuses an empty label', async () => {
    await expect(render({ label: ' ' })).rejects.toThrow('ButtonGroup: label: the text is empty');
  });
});

describe('the stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture in its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, fixture] of Object.entries(fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args, name).toMatchObject(fixture);
    }
  });
});
