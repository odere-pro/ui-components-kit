import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { menu } from '@odere-pro/ui-components-kit-core';
import { link16, moreHorizontal16, shareIos16 } from '@odere-pro/ui-components-kit-icons';
import Menu from './Menu.astro';
import * as stories from './stories/Menu.stories.ts';

const { fixtures } = menu;

const render = async (props: object | undefined, icon?: string) => {
  const container = await AstroContainer.create();
  const slots = icon === undefined ? {} : { slots: { icon } };
  return container.renderToString(Menu, { props: { ...props }, ...slots });
};

const triggerOf = (html: string) => /<button[^>]*aria-haspopup[^>]*>/.exec(html)?.[0] ?? '';
const entriesOf = (html: string) => html.match(/<button[^>]*role="menuitem"[^>]*>/g) ?? [];

describe('K-4 Menu renders a hidden button and a closed list', () => {
  it('ties the button and the list together', async () => {
    const html = await render(fixtures.default);
    const trigger = triggerOf(html);
    const id = /\sid="([^"]+)"/.exec(trigger)?.[1];
    const list = /aria-controls="([^"]+)"/.exec(trigger)?.[1];
    expect(trigger).toContain('aria-haspopup="menu"');
    expect(trigger).toContain('aria-expanded="false"');
    expect(trigger).toMatch(/\shidden[\s>]/);
    expect(html).toContain(
      `<div id="${list}" data-part="list" role="menu" popover="manual" aria-labelledby="${id}">`,
    );
  });

  it('writes each entry as a button outside the Tab order, with its icon and its label', async () => {
    const html = await render(fixtures.default);
    const entries = entriesOf(html);
    expect(entries).toHaveLength(3);
    for (const entry of entries) expect(entry).toMatch(/type="button".*tabindex="-1"/);
    expect(entries.map((entry) => /data-value="(\w+)"/.exec(entry)?.[1])).toEqual([
      'copy',
      'pin',
      'delete',
    ]);
    expect(html).toContain(`${link16}<span>Copy the link</span>`);
  });

  it('reads an icon name with more than one word', async () => {
    expect(await render(fixtures.long)).toContain(shareIos16);
  });

  it('writes no icon when an entry has none', async () => {
    const items = [
      { value: 'a', label: 'First' },
      { value: 'b', label: 'Second' },
    ];
    expect(await render({ label: 'More', items })).not.toContain('<svg');
  });

  it('says that an entry is disabled, and does not take it out of the arrow order', async () => {
    const [, entry = ''] = entriesOf(await render(fixtures.disabled));
    expect(entry).toContain('aria-disabled="true"');
    expect(entry).not.toMatch(/\sdisabled/);
  });

  it('shows the icon of the button alone, and keeps the label for a screen reader', async () => {
    const html = await render(fixtures.iconAlone, moreHorizontal16);
    expect(triggerOf(html)).toContain('data-icon-alone');
    expect(html).toContain('<span class="ui-visually-hidden">More actions of the run</span>');
    expect(triggerOf(await render(fixtures.default, moreHorizontal16))).not.toContain(
      'data-icon-alone',
    );
  });

  it('Q-16 writes no button with both aria-pressed and aria-expanded', async () => {
    for (const [name, fixture] of Object.entries(fixtures)) {
      const buttons = (await render(fixture)).match(/<button[^>]*>/g) ?? [];
      expect(
        buttons.filter((tag) => tag.includes('aria-expanded=')),
        name,
      ).not.toEqual([]);
      for (const tag of buttons) expect(tag, name).not.toContain('aria-pressed');
    }
  });

  it('refuses 1 entry and an icon that the library does not have', async () => {
    const copy = { value: 'copy', label: 'Copy' };
    await expect(render({ label: 'More', items: [copy] })).rejects.toThrow(/2 entries or more/);
    const items = [copy, { value: 'x', label: 'X', icon: 'unicorn' }];
    await expect(render({ label: 'More', items })).rejects.toThrow(
      /Menu: items\[1\]\.icon: "unicorn" is not an icon/,
    );
  });
});

describe('K-4 the stories of the Menu come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: Record<string, unknown> }>;
    for (const [name, fixture] of Object.entries(fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args, name).toMatchObject(fixture ?? {});
    }
  });
});
