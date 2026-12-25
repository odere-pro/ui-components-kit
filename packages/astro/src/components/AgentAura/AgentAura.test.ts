import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { agentAura } from '@odere-pro/ui-components-kit-core';
import AgentAura from './AgentAura.astro';
import * as stories from './stories/AgentAura.stories.ts';

const { fixtures } = agentAura;

const render = async (props: object = {}) => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(AgentAura, {
    props: { ...props },
    slots: { default: '<button>Write</button>' },
  });
  return html.replace(/<script.*<\/script>/s, '');
};

describe('A-4 AgentAura goes around the control that it gets', () => {
  it('puts the control first and the words of the state in a status region next to it', async () => {
    expect((await render(fixtures.working)).replace(/>\s+</g, '><').trim()).toBe(
      '<div class="ui-agent-aura" data-part="root" data-ui-aura data-working><button>Write</button><span class="ui-visually-hidden" role="status" data-ui-working><span data-part="state">agent-2 is writing a summary</span></span><span data-part="aura"></span></div>',
    );
  });

  it('has the same markup when no agent works, so a script needs 1 data attribute only', async () => {
    const html = await render(fixtures.default);
    expect(html).not.toContain('data-working');
    expect(html.replace('data-ui-aura', 'data-ui-aura data-working')).toBe(
      await render(fixtures.working),
    );
  });

  it('refuses an empty text, because the aura alone tells a screen reader nothing', async () => {
    await expect(render({ stateLabel: ' ' })).rejects.toThrow(
      'AgentAura: stateLabel: the text is empty',
    );
  });

  it('writes no style attribute and no inline handler', async () => {
    expect(await render(fixtures.working)).not.toMatch(/\s(style|on\w+)=/);
  });
});

describe('the stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, fixture] of Object.entries(fixtures))
      expect(named[name.charAt(0).toUpperCase() + name.slice(1)]?.args, name).toMatchObject(
        fixture,
      );
  });
});
