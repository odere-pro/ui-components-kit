import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { popover } from '@odere-pro/ui-components-kit-core';
import { info16 } from '@odere-pro/ui-components-kit-icons';
import Popover from './Popover.astro';
import * as stories from './stories/Popover.stories.ts';

const { fixtures } = popover;

const render = async (props: object | undefined, slots: Record<string, string> = {}) => {
  const container = await AstroContainer.create();
  return container.renderToString(Popover, { props: { ...props }, slots });
};

const triggerOf = (html: string) => /<button[^>]*aria-haspopup[^>]*>/.exec(html)?.[0] ?? '';

describe('L-3 Popover renders a hidden button and a closed panel', () => {
  it('ties the button and the panel together, and names the panel with the button', async () => {
    const html = await render(fixtures.default, { default: '<p>Text</p>' });
    const trigger = triggerOf(html);
    const id = /\sid="([^"]+)"/.exec(trigger)?.[1];
    const panel = /aria-controls="([^"]+)"/.exec(trigger)?.[1];
    expect(trigger).toContain('aria-haspopup="dialog"');
    expect(trigger).toContain('aria-expanded="false"');
    expect(trigger).toMatch(/\shidden[\s>]/);
    expect(html).toContain(
      `<div id="${panel}" data-part="panel" role="dialog" popover="manual" tabindex="-1" aria-labelledby="${id}">`,
    );
    expect(html).toMatch(/data-part="panel"[^>]*>\s*<p>Text<\/p>/);
    expect(html).not.toContain('aria-modal');
  });

  it('shows the icon of the button alone, and keeps the label for a screen reader', async () => {
    const html = await render(fixtures.iconAlone, { icon: info16 });
    expect(triggerOf(html)).toContain('data-icon-alone');
    expect(html).toContain('<span class="ui-visually-hidden">Details of the run</span>');
    expect(triggerOf(await render(fixtures.default, { icon: info16 }))).not.toContain(
      'data-icon-alone',
    );
  });

  it('Q-16 writes no button with both aria-pressed and aria-expanded', async () => {
    for (const [name, fixture] of Object.entries(fixtures)) {
      const buttons = (await render(fixture)).match(/<button[^>]*>/g) ?? [];
      expect(
        buttons.filter((tag) => tag.includes('aria-expanded=')),
        name,
      ).not.toEqual([]);
      for (const tag of buttons) expect(tag, name).not.toContain('aria-pressed');
    }
  });

  it('refuses an empty label', async () => {
    await expect(render({ label: '' })).rejects.toThrow('Popover: label: the text is empty');
  });
});

describe('L-3 the stories of the Popover come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: Record<string, unknown> }>;
    for (const [name, fixture] of Object.entries(fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args, name).toMatchObject(fixture ?? {});
    }
  });
});
