import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { badge } from '@odere-pro/ui-components-kit-core';
import Badge from './Badge.astro';
import * as stories from './stories/Badge.stories.ts';

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  return container.renderToString(Badge, { props: { ...props } });
};

describe('W21-8 Badge renders a label with a mark of its tone', () => {
  it('writes one span with the tone and the label', async () => {
    const html = await render(badge.fixtures.pass);
    expect(html).toMatch(/^<span class="ui-badge" data-tone="pass">/);
    expect(html).toMatch(/><span>Pass<\/span><\/span>$/);
    expect(html).not.toMatch(/style=|\son\w+=/);
  });

  it('writes the mark as an empty span hidden from a screen reader, before the label', async () => {
    const html = await render(badge.fixtures.fail);
    expect(html).toContain('<span aria-hidden="true"></span><span>Fail</span>');
  });

  it('gives the tone neutral when the tone has no value, and writes no mark for neutral', async () => {
    for (const fixture of [badge.fixtures.default, badge.fixtures.neutral]) {
      const html = await render(fixture);
      expect(html).toContain('data-tone="neutral"');
      expect(html).not.toContain('aria-hidden');
    }
  });

  it('refuses an empty label', async () => {
    await expect(render({ label: '' })).rejects.toThrow(/label/);
  });
});

describe('W21-8 the stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, fixture] of Object.entries(badge.fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args, name).toEqual(fixture);
    }
  });
});
