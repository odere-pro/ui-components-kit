import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { modeSwitch } from '@odere-pro/ui-components-kit-core';
import { weatherMoon16, weatherSunny16 } from '@odere-pro/ui-components-kit-icons';
import ModeSwitch from './ModeSwitch.astro';
import * as stories from './ModeSwitch.stories.ts';

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(ModeSwitch, { props: { ...props } });
  const tag = /<button[^>]*>/.exec(html)?.[0] ?? '';
  return { html, tag };
};

const drawings = (html: string) => [...html.matchAll(/ d="([^"]+)"/g)].map((match) => match[1]);

describe('W21-12 ModeSwitch renders a hidden toggle with 1 label', () => {
  it('Q-10 writes the label, the pressed state and the shortcut, with the button hidden', async () => {
    const { html, tag } = await render(modeSwitch.fixtures.default);
    expect(html).toContain('<span class="ui-mode-switch" data-ui-mode>');
    expect(tag).toContain('class="ui-button"');
    expect(tag).toContain('type="button"');
    expect(tag).toContain('data-variant="plain"');
    expect(tag).toContain('aria-pressed="true"');
    expect(tag).toContain('aria-keyshortcuts="T"');
    expect(tag).toMatch(/\shidden[\s>]/);
    expect(html).toMatch(/<span class="ui-visually-hidden">\s*Dark mode\s*<\/span>/);
  });

  it('Q-11 writes the sun, then the moon, in a button with an icon alone', async () => {
    const { html, tag } = await render(modeSwitch.fixtures.default);
    expect(tag).toContain('data-icon-alone');
    expect(drawings(html)).toEqual(drawings(weatherSunny16 + weatherMoon16));
  });

  it('writes the shortcut prop in capitals', async () => {
    const { tag } = await render(modeSwitch.fixtures.shortcut);
    expect(tag).toContain('aria-keyshortcuts="M"');
  });

  it('Q-10 writes no second name and no status region', async () => {
    const { html } = await render(modeSwitch.fixtures.default);
    expect(html).not.toContain('aria-label');
    expect(html).not.toContain('role="status"');
  });

  it('refuses an empty label and a long shortcut', async () => {
    const fixture = modeSwitch.fixtures.default;
    await expect(render({ ...fixture, label: '' })).rejects.toThrow(/label: the text is empty/);
    await expect(render({ ...fixture, shortcut: 'mm' })).rejects.toThrow(/one character/);
  });
});

describe('W21-12 the stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, fixture] of Object.entries(modeSwitch.fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args, name).toEqual(fixture);
    }
  });
});
