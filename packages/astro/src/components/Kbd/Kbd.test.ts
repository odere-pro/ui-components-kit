import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { kbd } from '@odere-pro/ui-components-kit-core';
import { expectStories } from '../../test/render.ts';
import Kbd from './Kbd.astro';
import * as stories from './Kbd.stories.ts';

const { fixtures } = kbd;

const render = async (props: object | undefined): Promise<string> => {
  const container = await AstroContainer.create();
  return (await container.renderToString(Kbd, { props: { ...props } })).trim();
};

const setsOf = (html: string) =>
  html.match(/<span data-part="keys"[\s\S]*?(?=<span data-part="keys"|$)/g) ?? [];
const openTagsOf = (html: string) => setsOf(html).map((set) => set.slice(0, set.indexOf('>') + 1));
const signsOf = (html: string) => html.match(/<kbd [^>]*>[^<]*<\/kbd>/g) ?? [];
const textOf = (sign: string) => sign.replace(/<[^>]+>/g, '');
const heard = (html: string) =>
  html
    .replace(/<(kbd|span)\b[^>]*aria-hidden="true"[^>]*>[^<]*<\/\1>/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();

describe('DS-1 Kbd renders the keys of 1 shortcut', () => {
  it('writes the words of label 1 time and hides each sign from a screen reader', async () => {
    const html = await render(fixtures.default);
    expect(html).toMatch(/^<span class="ui-kbd" data-part="root"><span data-part="keys"/);
    expect(setsOf(html)).toHaveLength(1);
    expect(heard(html)).toBe('Control K');
    expect(html).toMatch(/<span data-part="keys"><span class="ui-visually-hidden">Control K</);
    expect(signsOf(html).map(textOf)).toEqual(['Ctrl', 'K']);
    for (const sign of signsOf(html)) expect(sign).toContain('aria-hidden="true"');
    expect(html).not.toMatch(/data-ui-kbd|data-ui-mac/);
  });

  it('writes 2 sets with macKeys, and only the Mac set is hidden', async () => {
    const html = await render(fixtures.mac);
    expect(html).toMatch(/^<span [^>]*data-ui-kbd[ =>]/);
    const tags = openTagsOf(html);
    expect(tags.map((tag) => /data-ui-mac="(\w+)"/.exec(tag)?.[1])).toEqual(['false', 'true']);
    expect(tags.map((tag) => /\shidden\b/.test(tag))).toEqual([false, true]);
    expect(setsOf(html).map(heard)).toEqual(['Control K', 'Command K']);
  });

  it('writes the join between 2 signs with a space on each side, and no aria-hidden', async () => {
    const html = await render(fixtures.sequence);
    expect(html).toContain('</kbd> <span data-part="join">then</span> <kbd data-part="sign">');
    expect(html).not.toContain('aria-hidden');
    expect(html).not.toContain('ui-visually-hidden');
    expect(heard(html)).toBe('G then S');
  });

  it('hides the join from a screen reader when the set has words', async () => {
    const html = await render({ ...fixtures.sequence, label: 'G, then S' });
    expect(html).toMatch(/<span data-part="join" aria-hidden="true">then<\/span>/);
    expect(heard(html)).toBe('G, then S');
  });

  it.each(Object.entries(fixtures))(
    'writes no style, no handler and no tabindex for %s',
    async (_, fixture) => {
      expect(await render(fixture)).not.toMatch(/\sstyle=|\son\w+=|\stabindex=/);
    },
  );

  it('keeps the class and the id of the page', async () => {
    const html = await render({ ...fixtures.oneKey, class: 'end', id: 'close' });
    expect(html).toContain('class="ui-kbd end"');
    expect(html).toContain('id="close"');
  });

  it.each([
    ['an empty list of keys', { keys: [] }, /Kbd:.*keys/],
    ['an empty key', { keys: [''] }, /Kbd:.*keys/],
    ['macKeys with only label', { ...fixtures.default, macKeys: ['K'] }, /macLabel/],
  ])('refuses %s', async (_, props, message) => {
    await expect(render(props)).rejects.toThrow(message);
  });
});

expectStories(stories, fixtures);
