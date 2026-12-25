import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { agentLine } from '@odere-pro/ui-components-kit-core';
import { bot16, errorCircle16 } from '@odere-pro/ui-components-kit-icons';
import AgentLine from './AgentLine.astro';
import * as stories from './AgentLine.stories.ts';

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  return container.renderToString(AgentLine, { props: { ...props } });
};

const spoken = (html: string) =>
  html
    .replace(/<span[^>]*aria-hidden="true"[^>]*>.*?<\/span>/gs, '')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();

const fixtures = agentLine.fixtures;

describe('A-5 AgentLine says who works, its state and its time in one line', () => {
  it('writes a paragraph with the bot icon and the 3 parts, with a dot between 2 parts', async () => {
    const html = await render(fixtures.default);
    expect(html).toMatch(
      /^<p class="ui-agent-line" data-part="root" data-state="waiting-for-input">/,
    );
    expect(html).toContain(`<span data-part="icon" aria-hidden="true">${bot16}</span>`);
    expect(html.match(/<span data-part="divider" aria-hidden="true">·<\/span>/g)).toHaveLength(2);
  });

  it('reads a comma and no dot to a screen reader', async () => {
    expect(spoken(await render(fixtures.default))).toBe('Agent, Waiting for input, 12.4 s');
    expect(spoken(await render(fixtures.working))).toBe('Agent, Working');
  });

  it('shows the error icon in the place of the bot icon', async () => {
    const html = await render(fixtures.error);
    expect(html).toContain(errorCircle16);
    expect(html).not.toContain(bot16);
    expect(await render(fixtures.done)).toContain(bot16);
  });

  it('has no role, no heading and no live region', async () => {
    expect(await render(fixtures.default)).not.toMatch(/role=|aria-live|<h\d|tabindex/);
  });

  it('refuses an empty text and a state that it does not know', async () => {
    for (const key of ['label', 'stateLabel'])
      await expect(render({ ...fixtures.default, [key]: ' ' })).rejects.toThrow(
        `AgentLine: ${key}: the text is empty`,
      );
    await expect(render({ ...fixtures.default, state: 'asleep' })).rejects.toThrow(
      'AgentLine: state: asleep is not one of working, waiting-for-input, error, done',
    );
  });

  it('writes no style attribute and no inline handler', async () => {
    for (const fixture of Object.values(fixtures))
      expect(await render(fixture)).not.toMatch(/\sstyle=|\son\w+=/);
  });
});

describe('the AgentLine stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, fixture] of Object.entries(fixtures))
      expect(named[name.charAt(0).toUpperCase() + name.slice(1)]?.args, name).toEqual(fixture);
  });
});
