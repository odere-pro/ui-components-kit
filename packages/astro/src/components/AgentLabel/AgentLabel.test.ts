import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { agentLabel } from '@odere-pro/ui-components-kit-core';
import AgentLabel from './AgentLabel.astro';
import * as stories from './AgentLabel.stories.ts';

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  return container.renderToString(AgentLabel, { props: { ...props } });
};

describe('W24-1 AgentLabel renders the bot icon, the name and the word', () => {
  it('writes one span with the icon, then the name, then the word, with one space between the texts', async () => {
    const html = await render(agentLabel.fixtures.default);
    expect(html).toMatch(
      /^<span class="ui-agent-label"><svg aria-hidden="true"[^>]*>[\s\S]*?<\/svg><span>agent-2<\/span> <span>Agent<\/span><\/span>$/,
    );
  });

  it('hides the icon from a screen reader and keeps it out of the tab order', async () => {
    const html = await render(agentLabel.fixtures.default);
    expect(html).toContain('focusable="false"');
    expect(html).not.toMatch(/tabindex|role=|aria-live/);
  });

  it('writes no style attribute and no inline handler', async () => {
    for (const fixture of Object.values(agentLabel.fixtures))
      expect(await render(fixture)).not.toMatch(/\sstyle=|\son\w+=/);
  });

  it('writes a long name as it is', async () => {
    expect(await render(agentLabel.fixtures.long)).toContain(
      '<span>agent-for-the-weekly-report-of-the-north-store</span>',
    );
  });

  it('refuses an empty name or word', async () => {
    await expect(render({ agent: ' ', label: 'Agent' })).rejects.toThrow(
      /agent: the text is empty/,
    );
    await expect(render({ agent: 'agent-2', label: '' })).rejects.toThrow(
      /label: the text is empty/,
    );
  });
});

describe('W24-1 the AgentLabel stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, fixture] of Object.entries(agentLabel.fixtures))
      expect(named[name.charAt(0).toUpperCase() + name.slice(1)]?.args, name).toEqual(fixture);
  });
});
