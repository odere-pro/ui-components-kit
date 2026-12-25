import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { tooltip } from '@odere-pro/ui-components-kit-core';
import Tooltip from './Tooltip.astro';
import * as stories from './stories/Tooltip.stories.ts';

const { fixtures } = tooltip;

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  return container.renderToString(Tooltip, {
    props: { ...props },
    slots: { default: '<button>Copy</button>' },
  });
};

describe('WCAG 1.4.13 Tooltip renders its control and a closed hint', () => {
  it('writes the control first and the hint as text only', async () => {
    const html = await render(fixtures.default);
    expect(html).toMatch(
      /<button>Copy<\/button><span id="[^"]+" data-part="text" role="tooltip" popover="manual">Copies the link of this run<\/span>/,
    );
  });

  it('writes a control in the text as text, never as a control', async () => {
    const html = await render({ text: '<a href="/">More</a>' });
    expect(html).toContain('&lt;a href=');
    expect(html).not.toContain('<a ');
  });

  it('refuses an empty text', async () => {
    await expect(render({ text: ' ' })).rejects.toThrow('Tooltip: text: the text is empty');
  });
});

describe('the stories of the Tooltip come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: Record<string, unknown> }>;
    for (const [name, fixture] of Object.entries(fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args, name).toMatchObject(fixture ?? {});
    }
  });
});
