import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { modeSwitch } from '@odere-pro/ui-components-kit-core';
import ModeSwitch from './ModeSwitch.astro';
import * as stories from './ModeSwitch.stories.ts';

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(ModeSwitch, { props: { ...props } });
  const tag = /<button[^>]*>/.exec(html)?.[0] ?? '';
  return { html, tag };
};

describe('W21-12 ModeSwitch renders a hidden quiet button and a status region', () => {
  it('writes the dark label, its name, the shortcut and the 4 texts, with the button hidden', async () => {
    const { html, tag } = await render(modeSwitch.fixtures.default);
    expect(html).toContain('<span class="ui-mode-switch" data-ui-mode>');
    expect(tag).toContain('class="ui-button"');
    expect(tag).toContain('type="button"');
    expect(tag).toContain('data-variant="plain"');
    expect(tag).toContain('data-dark="Dark"');
    expect(tag).toContain('data-light="Light"');
    expect(tag).toContain('data-to-dark="Switch to dark mode"');
    expect(tag).toContain('data-to-light="Switch to light mode"');
    expect(tag).toContain('aria-keyshortcuts="T"');
    expect(tag).toContain('aria-label="Dark: Switch to light mode"');
    expect(tag).toMatch(/\shidden[\s>]/);
    expect(tag).not.toContain('aria-pressed');
    expect(html).toContain('>Dark</button>');
  });

  it('writes the shortcut prop in capitals', async () => {
    const { tag } = await render(modeSwitch.fixtures.shortcut);
    expect(tag).toContain('aria-keyshortcuts="M"');
  });

  it('writes a status region with an empty VisuallyHidden span', async () => {
    const { html } = await render(modeSwitch.fixtures.default);
    expect(html).toContain('<span role="status"><span class="ui-visually-hidden"></span></span>');
  });

  it('refuses an empty text and a long shortcut', async () => {
    const fixture = modeSwitch.fixtures.default;
    await expect(render({ ...fixture, light: '' })).rejects.toThrow(/light: the text is empty/);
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
