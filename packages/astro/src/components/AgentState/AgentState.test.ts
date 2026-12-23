import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { agentStateContract, agentStates } from '@odere-pro/core';
import AgentState from './AgentState.astro';
import * as stories from './AgentState.stories.ts';

const fixtures = agentStateContract.fixtures;

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  return container.renderToString(AgentState, { props: { ...props } });
};

describe('W24-2 AgentState renders the state in words', () => {
  it('writes one span with data-state, the mark, the label and the step', async () => {
    expect(await render(fixtures.working)).toBe(
      '<span class="ui-agent-state" data-state="working"><span aria-hidden="true"></span><span>Working</span> <span>Reads the order list</span></span>',
    );
  });

  it.each(agentStates.filter((state) => state !== 'error'))(
    'writes the mark and no icon for the state %s',
    async (state) => {
      const html = await render({ state, label: 'Word' });
      expect(html).toContain(`data-state="${state}"`);
      expect(html).toContain('<span aria-hidden="true"></span><span>Word</span>');
      expect(html).not.toContain('<svg');
    },
  );

  it('writes the error icon and no mark for the state error', async () => {
    const html = await render(fixtures.error);
    expect(html).toMatch(
      /^<span class="ui-agent-state" data-state="error"><svg aria-hidden="true"[^>]*>[\s\S]*<\/svg><span>Error<\/span><\/span>$/,
    );
    expect(html).not.toContain('<span aria-hidden="true">');
  });

  it('writes the label as the last span of a working state with no step, so the band moves on it', async () => {
    expect(await render({ state: 'working', label: 'Working' })).toBe(
      '<span class="ui-agent-state" data-state="working"><span aria-hidden="true"></span><span>Working</span></span>',
    );
  });

  it('writes no step span when the step is not set', async () => {
    expect(await render(fixtures.done)).toBe(
      '<span class="ui-agent-state" data-state="done"><span aria-hidden="true"></span><span>Done</span></span>',
    );
  });

  it('is no live region and no control: no role, no aria-live, no tab stop', async () => {
    for (const fixture of Object.values(fixtures)) {
      const html = await render(fixture);
      expect(html).not.toMatch(/role=|aria-live|tabindex|\sstyle=|\son\w+=/);
    }
  });

  it('refuses an empty label and an empty step', async () => {
    await expect(render({ state: 'done', label: ' ' })).rejects.toThrow(/label: the text is empty/);
    await expect(render({ state: 'working', label: 'Working', step: '' })).rejects.toThrow(
      /step: the text is empty/,
    );
  });
});

describe('W24-2 the AgentState stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, fixture] of Object.entries(fixtures))
      expect(named[name.charAt(0).toUpperCase() + name.slice(1)]?.args, name).toEqual(fixture);
  });
});
