import { describe, expect, it } from 'vitest';
import { renderHtml } from '../../test/render-html.ts';
import { emptyState } from '@odere-pro/ui-components-kit-core';
import { add16, play20 } from '@odere-pro/ui-components-kit-icons';
import StoryIcon from '../../test/StoryIcon.tsx';
import EmptyState from './EmptyState.tsx';
import * as stories from './EmptyState.stories.ts';

const iconOf = (svg: string) => ({ component: StoryIcon, props: { svg } });

const render = async (props: object, slots: Record<string, unknown> = {}) => {
  return renderHtml(EmptyState, { props: { ...props }, slots });
};

const fixtures = emptyState.fixtures;

describe('K-4 EmptyState says why the view is empty and what to do next', () => {
  it('writes the icon, the title, the text and one button, in this order', async () => {
    const html = await render(fixtures.default, {
      icon: iconOf(play20),
      buttonIcon: iconOf(add16),
    });
    const order = [
      '<div class="ui-empty-state" data-part="root" data-ui-empty-state',
      `<span data-part="icon" aria-hidden="true">${play20}</span>`,
      'data-part="title">No runs yet</h3>',
      '<p data-part="text">Start a run to see its steps here.</p>',
      `${add16}<span data-part="label">Start a run</span></button>`,
    ].map((text) => html.indexOf(text));
    expect(order).not.toContain(-1);
    expect(order).toEqual([...order].sort((one, two) => one - two));
    expect(html.match(/<button/g)).toHaveLength(1);
  });

  it('gives the button its context, and hides it until the behaviour binds (JS-1)', async () => {
    const html = await render(fixtures.default);
    const button = /<button[^>]*>/.exec(html)?.[0] ?? '';
    const heading = /<h3 id="([^"]+)"/.exec(html)?.[1] ?? 'none';
    expect(button).toContain(`aria-describedby="${heading}"`);
    expect(button).toContain('data-value="start"');
    expect(button).toMatch(/\shidden/);
    expect(button).not.toContain('data-seal');
    expect(html).not.toContain('data-part="icon"');
  });

  it('has the seal look only when the page asks for it (C-3)', async () => {
    expect(await render(fixtures.seal ?? {})).toMatch(/<button[^>]*\sdata-seal/);
  });

  it('takes the heading level of the page', async () => {
    const html = await render({ ...fixtures.default, level: 2 });
    expect(html).toMatch(/<h2 [^>]*>No runs yet<\/h2>/);
  });

  it('refuses each empty text and a level outside 2 to 6', async () => {
    for (const key of ['title', 'text', 'buttonLabel'])
      await expect(render({ ...fixtures.default, [key]: ' ' })).rejects.toThrow(
        `EmptyState: ${key}: the text is empty`,
      );
    await expect(render({ ...fixtures.default, level: 7 })).rejects.toThrow('EmptyState: level: ');
  });

  it('writes no style attribute and no inline handler', async () => {
    for (const fixture of Object.values(fixtures))
      expect(await render(fixture)).not.toMatch(/\sstyle=|\son\w+=/);
  });
});

describe('the EmptyState stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture in its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, fixture] of Object.entries(fixtures))
      expect(named[name.charAt(0).toUpperCase() + name.slice(1)]?.args, name).toMatchObject(
        fixture,
      );
  });
});
