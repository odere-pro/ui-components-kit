import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { list } from '@odere-pro/ui-components-kit-core';
import { checkmark16 } from '@odere-pro/ui-components-kit-icons';
import { describe, expect, it } from 'vitest';
import List from './List.astro';
import * as stories from './stories/List.stories.ts';

const render = async (props: object, slots: Record<string, string> = {}): Promise<string> => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(List, { props: { ...props }, slots });
  return html.trim().replace(/>\s+</g, '><');
};

describe('List renders a native list', () => {
  it('writes a ul, or an ol with numbered', async () => {
    const items = [{ text: 'a' }, { text: 'b' }];
    const inside = '<li>a</li><li>b</li>';
    expect(await render({ items })).toBe(`<ul class="ui-list">${inside}</ul>`);
    expect(await render({ items, numbered: true })).toBe(`<ol class="ui-list">${inside}</ol>`);
  });

  it('writes the first number only when it is not 1 and the items have numbers', async () => {
    const items = [{ text: 'a' }];
    expect(await render({ items, numbered: true, start: 0 })).toContain('start="0"');
    expect(await render({ items, numbered: true, start: 1 })).not.toContain('start');
    expect(await render({ items, start: 4 })).not.toContain('start');
  });

  it('writes the state of a task as a drawing and as a text', async () => {
    const html = await render(list.fixtures.tasks ?? {});
    expect(html).toContain(
      `<li data-task="done"><span aria-hidden="true">${checkmark16}</span><span class="ui-visually-hidden">Done </span>Count the money</li>`,
    );
    expect(html).toContain(
      '<li data-task="open"><span aria-hidden="true"></span><span class="ui-visually-hidden">Open </span>Open the door</li>',
    );
  });

  it('gives the 2 words to the tasks of the second level', async () => {
    const items = [{ text: 'a', items: [{ text: 'b', checked: false }] }];
    const html = await render({ items, doneLabel: 'Done', openLabel: 'Open' });
    expect(html).toContain('<li>a<ul class="ui-list"><li data-task="open">');
    expect(html).toContain('Open </span>b</li></ul></li></ul>');
  });

  it('shows the slot in place of the items', async () => {
    const html = await render({ items: [{ text: 'a' }] }, { itemsContent: '<li><b>b</b></li>' });
    expect(html).toBe('<ul class="ui-list"><li><b>b</b></li></ul>');
  });

  it('shows a tag in a text as text', async () => {
    expect(await render({ items: [{ text: '<b>a</b>' }] })).toContain('<li>&lt;b&gt;a&lt;/b&gt;');
  });

  it('stops the build for a task with no words', async () => {
    await expect(render({ items: [{ text: 'a', checked: true }] })).rejects.toThrow(
      'List: doneLabel: a task needs a word for its state; openLabel: a task needs',
    );
  });
});

describe('the stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, fixture] of Object.entries(list.fixtures))
      expect(named[name.charAt(0).toUpperCase() + name.slice(1)]?.args, name).toBe(fixture);
  });
});
