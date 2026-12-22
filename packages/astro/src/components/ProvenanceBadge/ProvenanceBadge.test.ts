import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { provenanceBadge } from '@odere-pro/core';
import ProvenanceBadge from './ProvenanceBadge.astro';
import * as stories from './ProvenanceBadge.stories.ts';

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  return container.renderToString(ProvenanceBadge, { props: { ...props } });
};

describe('W24-3 ProvenanceBadge renders the sparkle icon, the words and the name', () => {
  it('writes one span with the icon, then the words, then the name, with one space between the texts', async () => {
    expect(await render(provenanceBadge.fixtures.default)).toMatch(
      /^<span class="ui-provenance-badge"><svg aria-hidden="true"[^>]*>[\s\S]*?<\/svg><span>Written by<\/span> <span>agent-2<\/span><\/span>$/,
    );
  });

  it('is no control and no live region', async () => {
    for (const fixture of Object.values(provenanceBadge.fixtures))
      expect(await render(fixture)).not.toMatch(/role=|aria-live|tabindex|\sstyle=|\son\w+=/);
  });

  it('refuses an empty name or word', async () => {
    await expect(render({ label: '', agent: 'agent-2' })).rejects.toThrow(
      /label: the text is empty/,
    );
    await expect(render({ label: 'Written by', agent: ' ' })).rejects.toThrow(
      /agent: the text is empty/,
    );
  });
});

describe('W24-3 the ProvenanceBadge stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, fixture] of Object.entries(provenanceBadge.fixtures))
      expect(named[name.charAt(0).toUpperCase() + name.slice(1)]?.args, name).toEqual(fixture);
  });
});
