import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { searchDialog } from '@odere-pro/ui-components-kit-core';
import { document16 } from '@odere-pro/ui-components-kit-icons';
import SearchDialog from './SearchDialog.astro';
import * as keys from './stories/SearchDialogKeys.stories.ts';
import * as places from './stories/SearchDialogPlaces.stories.ts';
import * as stories from './stories/SearchDialog.stories.ts';

const { fixtures } = searchDialog;
const base = fixtures.default;

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  return container.renderToString(SearchDialog, { props: { ...props } });
};

const tagOf = (html: string, attribute: string) =>
  new RegExp(`<[a-z]+[^>]*${attribute}[^>]*>`).exec(html)?.[0] ?? '';
const triggerOf = (html: string) => tagOf(html, 'aria-haspopup="dialog"');

describe('SearchDialog renders a hidden button and a closed window', () => {
  it('names the window, the field and the list, and ties the field to the list', async () => {
    const html = await render(base);
    const input = tagOf(html, 'role="combobox"');
    const list = tagOf(html, 'role="listbox"');
    expect(tagOf(html, 'data-part="window"')).toContain('aria-label="Search the shop"');
    expect(input).toContain(`aria-controls="${/\sid="([^"]+)"/.exec(list)?.[1]}"`);
    expect(input).toMatch(/type="text".*aria-autocomplete="list".*aria-expanded="true"/);
    expect(html).toContain(`<label data-part="field" for="${/\sid="([^"]+)"/.exec(input)?.[1]}"`);
    expect(list).toContain('aria-label="Results"');
  });

  it('writes a link for an address and a button for an action, each outside the Tab order', async () => {
    const html = await render(base);
    const link = tagOf(html, 'href="/orders/1042"');
    const action = tagOf(html, 'data-value="new-order"');
    expect(link).toMatch(/^<a .*data-filter="order".*role="option".*tabindex="-1"/);
    expect(action).toMatch(/^<button .*role="option".*tabindex="-1"/);
    expect(html).toContain(document16);
  });

  it('gives each group a name and does not read its visible label a second time', async () => {
    const html = await render(base);
    expect(tagOf(html, 'role="group" aria-label="Open now"')).not.toBe('');
    expect(html).toContain('<span data-part="group-label" aria-hidden="true">Open now</span>');
  });

  it('presses the first filter, and only that one is in the Tab order', async () => {
    const chips = (await render(base)).match(/<button[^>]*data-variant="chip"[^>]*>/g) ?? [];
    expect(chips.map((chip) => /aria-pressed="(\w+)"/.exec(chip)?.[1])).toEqual([
      'true',
      'false',
      'false',
      'false',
    ]);
    expect(chips.filter((chip) => chip.includes('tabindex="0"'))).toHaveLength(1);
  });

  it('hides the button until the script binds, and goes to a page with no script', async () => {
    expect(triggerOf(await render(base))).toMatch(/\shidden[\s>]/);
    expect(await render(base)).not.toContain('class="ui-link"');
    expect(await render(fixtures.onlyResults)).toMatch(/class="ui-link" href="\/search"/);
  });

  it('has no button with `omitButton`, and marks `slashKey` for the script', async () => {
    const omitted = await render(fixtures.omitButton);
    expect(triggerOf(omitted)).toBe('');
    expect(omitted).not.toContain('data-slash-key');
    expect(tagOf(omitted, 'role="combobox"')).not.toBe('');
    expect(tagOf(await render(fixtures.slashKey), 'data-ui-search-dialog')).toContain(
      'data-slash-key',
    );
  });

  it('shows no key when the shortcut is off, and the key of the page when it gives one', async () => {
    const off = await render(fixtures.onlyResults);
    expect(off).not.toContain('data-shortcut');
    expect(off).not.toContain('<kbd');
    const own = await render({ ...base, shortcut: 'J' });
    expect(own).toContain('data-shortcut="j"');
    expect(own).toMatch(/<kbd\s*>J<\/kbd\s*>/);
  });

  it('shows the text of the loading state in place of the list', async () => {
    const html = await render(fixtures.loading);
    expect(tagOf(html, 'data-part="message"')).not.toMatch(/\shidden[\s>]/);
    expect(html).toMatch(/data-part="message"[^>]*>\s*Loading the results\s*</);
    expect(tagOf(html, 'role="listbox"')).toMatch(/\shidden[\s>]/);
  });

  it('takes an empty optional text as no text', async () => {
    const items = [{ label: 'Orders', href: '/orders', context: '', endText: ' ', icon: '' }];
    const html = await render({ ...base, shortcut: '', groups: [{ label: 'Pages', items }] });
    expect(html).toContain('data-shortcut="k"');
    expect(html).not.toMatch(/data-part="(divider|context|end)"/);
  });

  it('refuses an icon that the library does not have', async () => {
    const items = [{ label: 'Orders', href: '/orders', icon: 'unicorn' }];
    await expect(render({ ...base, groups: [{ label: 'Pages', items }] })).rejects.toThrow(
      /SearchDialog: items\[0\]\.icon: "unicorn" is not an icon/,
    );
  });
});

describe('the stories of the SearchDialog come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = { ...stories, ...places, ...keys } as unknown as Record<
      string,
      { args?: Record<string, unknown> }
    >;
    for (const [name, fixture] of Object.entries(fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args, name).toMatchObject(fixture ?? {});
    }
  });
});
