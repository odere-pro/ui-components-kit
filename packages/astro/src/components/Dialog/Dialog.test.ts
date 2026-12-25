import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { dialog } from '@odere-pro/ui-components-kit-core';
import Dialog from './Dialog.astro';
import * as stories from './stories/Dialog.stories.ts';

const { fixtures } = dialog;

const render = async (props: object | undefined, content?: string) => {
  const container = await AstroContainer.create();
  const slots = content === undefined ? {} : { slots: { default: content } };
  return container.renderToString(Dialog, { props: { ...props }, ...slots });
};

const rootOf = (html: string) => /<dialog[^>]*>/.exec(html)?.[0] ?? '';

describe('K-8 Dialog renders a closed native dialog', () => {
  it('names the dialog with its title and describes it with its text', async () => {
    const html = await render(fixtures.default);
    const root = rootOf(html);
    const title = /aria-labelledby="([^"]+)"/.exec(root)?.[1] ?? '';
    const text = /aria-describedby="([^"]+)"/.exec(root)?.[1] ?? '';
    expect(root).toContain('id="send-report"');
    expect(root).not.toMatch(/\sopen|role=|aria-modal/);
    expect(html).toContain(`<h2 id="${title}" data-part="title">Send the report?</h2>`);
    expect(html).toMatch(new RegExp(`<p id="${text}" data-part="text">The report goes to`));
  });

  it('writes no text part and no description with no text', async () => {
    const props = { ...fixtures.default, text: undefined };
    const html = await render(props);
    expect(html).not.toContain('aria-describedby');
    expect(html).not.toContain('data-part="text"');
  });

  it('puts the slot between the text and the buttons, only when the page fills it', async () => {
    expect(await render(fixtures.default)).not.toContain('data-part="content"');
    const html = await render(fixtures.default, '<input name="reason">');
    const order = ['data-part="text"', '<input name="reason">', 'data-part="actions"'];
    const places = order.map((part) => html.indexOf(part));
    expect(places).toEqual([...places].sort((a, b) => a - b));
    expect(places[0]).toBeGreaterThan(0);
  });

  it('puts the quiet button first and the one seal button last', async () => {
    const buttons = (await render(fixtures.default)).match(/<button[^>]*>/g) ?? [];
    expect(buttons).toHaveLength(2);
    expect(buttons[0]).toContain('data-value="dismiss"');
    expect(buttons[0]).not.toContain('data-seal');
    expect(buttons[1]).toMatch(/data-seal.*data-value="confirm"/);
  });

  it('marks an action that the user cannot undo', async () => {
    expect(rootOf(await render(fixtures.destructive))).toContain('data-destructive');
    expect(rootOf(await render(fixtures.default))).not.toContain('data-destructive');
  });

  it('refuses an empty title', async () => {
    await expect(render({ ...fixtures.default, title: '' })).rejects.toThrow(
      /Dialog: title: the text is empty/,
    );
  });
});

describe('K-8 the stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: Record<string, unknown> }>;
    for (const [name, fixture] of Object.entries(fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args, name).toMatchObject(fixture ?? {});
    }
  });
});
