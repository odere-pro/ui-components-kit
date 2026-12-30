import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { composer } from '@odere-pro/ui-components-kit-core';
import Composer from './Composer.astro';
import * as stories from './Composer.stories.ts';

const { fixtures } = composer;

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  return container.renderToString(Composer, { props: { ...props } });
};
const order = (html: string) =>
  [...html.matchAll(/<(?:textarea|button[^>]*data-value="(\w+)")/g)].map((m) => m[1] ?? 'field');

describe('Composer renders a native form that waits for its behaviour', () => {
  it('has the buttons and the field in the order of the keyboard', async () => {
    expect(order(await render({ ...fixtures.working, attachLabel: 'Attach a file' }))).toEqual([
      'attach',
      'field',
      'stop',
      'send',
    ]);
    expect(order(await render(fixtures.long))).toEqual(['field', 'send']);
  });

  it('hides each button until the behaviour binds', async () => {
    const html = await render({ ...fixtures.working, attachLabel: 'Attach a file' });
    const buttons = html.match(/<button[^>]*>/g) ?? [];
    expect(buttons).toHaveLength(3);
    for (const button of buttons) expect(button).toMatch(/\shidden/);
  });

  it('names the field and gives it 1 line', async () => {
    const field = /<textarea[^>]*>/.exec(await render(fixtures.default))?.[0];
    expect(field).toContain('aria-label="Reply to the agent"');
    expect(field).toContain('placeholder="Reply to the agent"');
    expect(field).toContain('rows="1"');
  });

  it('has the status region on the page also when no agent works', async () => {
    const quiet = await render(fixtures.default);
    expect(quiet).toMatch(/<p data-part="working-text" role="status"/);
    expect(quiet).not.toContain('data-working=');
    const working = await render(fixtures.working);
    expect(working).toMatch(
      /<form class="ui-composer" data-part="root" data-ui-composer[^>]* data-working/,
    );
    expect(working).toContain('agent-2 is writing a reply');
  });

  it('writes no style attribute and no inline handler, and draws the aura with no element', async () => {
    const html = await render(fixtures.working);
    expect(html).not.toMatch(/\s(style|on\w+)=/);
    expect(html).not.toMatch(/(class|data-part)="[^"]*aura/);
  });

  it('writes the text limit on the field, and an empty status region with its words', async () => {
    const html = await render(fixtures.limit);
    expect(/<textarea[^>]*>/.exec(html)?.[0]).toMatch(/\smaxlength="40"/i);
    expect(html).toMatch(
      /<p data-part="limit" role="status" data-text="A message has 40 characters or less\."[^>]*><\/p>/,
    );
    expect(await render(fixtures.default)).not.toContain('data-part="limit"');
  });

  it('writes no place for more buttons when the slot is empty', async () => {
    expect(await render(fixtures.default)).not.toContain('data-part="buttons"');
  });

  it('refuses an empty label', async () => {
    await expect(render({ ...fixtures.default, label: '' })).rejects.toThrow(
      'Composer: label: the text is empty',
    );
  });
});

describe('the stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture in its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, fixture] of Object.entries(fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args, name).toMatchObject(fixture);
    }
  });
});
