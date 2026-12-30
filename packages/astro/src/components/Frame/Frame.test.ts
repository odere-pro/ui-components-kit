import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { frame } from '@odere-pro/ui-components-kit-core';
import Frame from './Frame.astro';
import * as frameStories from './stories/Frame.stories.ts';
import * as barStories from './stories/FrameBars.stories.ts';
import * as controlStories from './stories/FrameControls.stories.ts';
import * as sideStories from './stories/FrameSides.stories.ts';

const slots = {
  left: '<ul><li>Start</li></ul>',
  default: '<p>The first paragraph of the page.</p>',
  right: '<ul><li>Overview</li></ul>',
};

const render = async (props: object | undefined, filled: Record<string, string> = slots) => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(Frame, { props: { ...props }, slots: filled });
  return { html, tags: html.match(/<(aside|main|a)\b[^>]*>/g) ?? [] };
};

describe('W23-2 Frame renders the 3 slots in native landmarks', () => {
  it('writes the left aside, the main and the right aside, in that order', async () => {
    const { html } = await render(frame.fixtures.default);
    expect(html).toMatch(
      /<div class="ui-frame">\s*<aside[^>]*>\s*<ul><li>Start<\/li><\/ul>\s*<\/aside>\s*<main[^>]*>\s*<p>The first paragraph of the page\.<\/p>\s*<\/main>\s*<aside[^>]*>\s*<ul><li>Overview<\/li><\/ul>\s*<\/aside>/,
    );
  });

  it('names each aside from its label prop, and lets the keyboard reach it', async () => {
    const { tags } = await render(frame.fixtures.long);
    const [left, , right] = tags;
    expect(left).toContain('aria-label="All the pages of the full site"');
    expect(right).toContain('aria-label="All the sections on this page"');
    for (const aside of [left, right]) expect(aside).toContain('tabindex="0"');
    expect(left).toContain('data-slot="left"');
    expect(right).toContain('data-slot="right"');
  });

  it('writes one main, with no role and no label of its own', async () => {
    const { html, tags } = await render(frame.fixtures.default);
    expect(html.match(/<main\b/g)).toHaveLength(1);
    expect(tags[1]).not.toMatch(/\srole=|aria-label/);
  });

  it('S-1 writes no right aside when the right slot has no content', async () => {
    const text = '<p>Text.</p>';
    for (const filled of [{ default: text }, { default: text, right: ' \n ' }]) {
      const { html, tags } = await render(frame.fixtures.default, filled);
      expect(html.match(/<aside\b/g)).toHaveLength(1);
      expect(tags[0]).toContain('data-slot="left"');
    }
  });

  it('S-1 takes no rightLabel for a page with 1 side slot, and draws a right slot with no name', async () => {
    const { right, ...one } = slots;
    const { html } = await render(frame.fixtures.leftOnly, one);
    expect(html.match(/<aside\b/g)).toHaveLength(1);
    const both = await render(frame.fixtures.leftOnly, { ...one, right });
    const asides = both.html.match(/<aside\b[^>]*>/g) ?? [];
    expect(asides).toHaveLength(2);
    expect(asides[0]).toContain('aria-label');
    expect(asides[1]).not.toContain('aria-label');
  });

  it('writes no skip link without skipLabel', async () => {
    const { html } = await render(frame.fixtures.default);
    expect(html).not.toMatch(/<a\b/);
  });

  it('writes the skip link to the main slot first, when skipLabel has a value', async () => {
    const { html, tags } = await render(frame.fixtures.skipLink);
    expect(tags[0]).toMatch(/^<a\b[^>]*href="#main"/);
    expect(html).toContain('>Skip to the content</a>');
    expect(tags.find((tag) => tag.startsWith('<main'))).toContain('id="main"');
  });

  it('S-1 puts the header slot first in the main, above the content', async () => {
    const { html } = await render(frame.fixtures.leftOnly, {
      left: slots.left,
      header: '<header><h1>Orders</h1></header>',
      default: slots.default,
    });
    expect(html).toMatch(
      /<main id="main" tabindex="-1">\s*<header><h1>Orders<\/h1><\/header>\s*<div data-slot="content">\s*<p>The first paragraph of the page\.<\/p>\s*<\/div>\s*<\/main>/,
    );
  });

  it('S-1 writes no content box when the header slot has no content', async () => {
    const { html } = await render(frame.fixtures.default, { ...slots, header: ' \n ' });
    expect(html).not.toContain('data-slot="content"');
  });

  it('S-1 puts the slot top in a header after the skip link, before the columns', async () => {
    const top = '<nav>Pages</nav>';
    const { html } = await render(frame.fixtures.skipLink, { ...slots, top });
    expect(html).toMatch(
      /<\/a>\s*<header data-slot="top">\s*<nav>Pages<\/nav>\s*<\/header>\s*<aside/,
    );
    expect(html.match(/<aside\b/g)).toHaveLength(2);
    expect((await render(frame.fixtures.skipLink)).html).not.toContain('<header');
  });

  it('S-1 writes no left column and no left control with a top bar and no left slot', async () => {
    const { default: main, right } = slots;
    const top = '<nav>Pages</nav>';
    const one = await render({ leftLabel: 'Site', sideControls: true }, { default: main, top });
    expect(one.html).not.toMatch(/<aside\b|role="separator"|-toggle"/);
    const two = await render(frame.fixtures.sideControls, { default: main, right, top });
    expect(two.html.match(/<aside\b/g)).toHaveLength(1);
    expect(two.html.match(/role="separator"/g)).toHaveLength(1);
    expect(two.html).not.toMatch(/data-part="left-|data-slot="left"/);
  });

  it('Q-28 marks the Frame whose right slot shows on a wide screen only', async () => {
    const wide = await render(frame.fixtures.rightWideOnly);
    expect(wide.html).toMatch(/<div class="ui-frame" data-ui-right-wide-only(?:="")?>/);
    expect(wide.html.match(/<aside\b/g)).toHaveLength(2);
    for (const props of [
      frame.fixtures.default,
      { ...frame.fixtures.default, rightWideOnly: false },
    ])
      expect((await render(props)).html).not.toContain('wide-only');
  });

  it('S-6 writes no control and no id of a side column without sideControls', async () => {
    const { html } = await render(frame.fixtures.default);
    expect(html).not.toMatch(/role="separator"|<button|data-ui-side-controls|<aside[^>]*\sid=/);
  });

  it('S-6 writes a hidden button and a hidden separator for each side column', async () => {
    const { html } = await render(frame.fixtures.sideControls);
    for (const [side, label, now] of [
      ['left', 'Site', '50'],
      ['right', 'On this page', '65'],
    ]) {
      const aside = html.match(new RegExp(`<aside[^>]*data-slot="${side}"[^>]*>`))?.[0] ?? '';
      const id = /\sid="([^"]+)"/.exec(aside)?.[1] ?? 'none';
      const box = html.split(`data-part="${side}-toggle"`)[1] ?? '';
      expect(box).toMatch(/^[^>]*\shidden/);
      const button = /<button[^>]*>[\s\S]*?<\/button>/.exec(box)?.[0] ?? '';
      expect(button).toContain('aria-expanded="true"');
      expect(button).toContain(`aria-controls="${id}"`);
      expect(button).toContain(`>${label}</span>`);
      const handle = html.match(new RegExp(`<div[^>]*data-part="${side}-handle"[^>]*>`))?.[0];
      for (const text of [
        'role="separator"',
        'tabindex="0"',
        `aria-label="${label}"`,
        `aria-controls="${id}"`,
        'aria-orientation="vertical"',
        'aria-valuemin="0"',
        'aria-valuemax="100"',
        `aria-valuenow="${now}"`,
      ])
        expect(handle).toContain(text);
      expect(handle).toMatch(/\shidden/);
    }
  });

  it('S-6 puts each control next to its column, in the order of the focus', async () => {
    const { html } = await render(frame.fixtures.sideControls);
    const order = [...html.matchAll(/data-part="((?:left|right)-\w+)"|data-slot="(\w+)"|<(main)/g)];
    expect(order.map(([, control, slot, main]) => control ?? slot ?? main)).toEqual([
      'left-toggle',
      'left',
      'left-handle',
      'main',
      'right-handle',
      'right-toggle',
      'right',
    ]);
  });

  it('S-6 writes only the left controls with no right slot, and refuses a right slot with no name', async () => {
    const { right, ...one } = slots;
    const props = { leftLabel: 'Site', sideControls: true };
    const { html } = await render(props, one);
    expect(html.match(/role="separator"/g)).toHaveLength(1);
    await expect(render(props, { ...one, right })).rejects.toThrow(
      /rightLabel: the controls of the right slot have no name/,
    );
  });

  it('S-1, S-5 writes each bar at the bottom in the order of the focus, and none with no content', async () => {
    const bars = { bottom: '<p>Log</p>', status: '<p>State</p>', phoneNav: '<p>Pages</p>' };
    const { html } = await render(frame.fixtures.bottomLabel, { ...slots, ...bars });
    const order = [...html.matchAll(/data-slot="([\w-]+)"/g)].map(([, slot]) => slot);
    expect(order).toEqual(['left', 'bottom', 'right', 'status', 'phone-nav']);
    const panel = /<section[^>]*>/.exec(html)?.[0] ?? '';
    for (const text of ['aria-label="Log"', 'tabindex="0"']) expect(panel).toContain(text);
    expect(panel).not.toMatch(/\shidden/);
    const closed = await render(frame.fixtures.bottomClosed, { ...slots, ...bars });
    expect(closed.html).toMatch(/<section[^>]*\shidden/);
    const plain = await render(frame.fixtures.leftOnly, slots);
    expect(plain.html).not.toMatch(/data-slot="(?:bottom|status|phone-nav)"/);
    await expect(render(frame.fixtures.leftOnly, { ...slots, ...bars })).rejects.toThrow(
      /bottomLabel: the panel at the bottom has no name/,
    );
  });

  it('S-6 marks the root for a rail and for an overlay', async () => {
    const root = async (props: object | undefined) =>
      (await render(props, slots)).html.slice(0, 200);
    expect(await root(frame.fixtures.leftRail)).toMatch(/^<div[^>]*data-ui-left-rail/);
    expect(await root(frame.fixtures.rightOverlay)).toMatch(/^<div[^>]*data-ui-right-overlay/);
    expect(await root(frame.fixtures.sideControls)).not.toMatch(
      /data-ui-(?:left-rail|right-overlay)/,
    );
  });

  it('writes no style attribute and no inline handler', async () => {
    const { right, ...one } = slots;
    for (const fixture of Object.values(frame.fixtures)) {
      const { html } = await render(fixture, 'rightLabel' in fixture ? { ...one, right } : one);
      expect(html).not.toMatch(/\sstyle=|\son\w+=/);
    }
  });

  it('refuses an empty name of the left slot', async () => {
    await expect(render({ leftLabel: '', rightLabel: 'On this page' })).rejects.toThrow(
      /leftLabel: the text is empty/,
    );
  });
});

describe('W23-2 the Frame stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture in its args', () => {
    const named = {
      ...frameStories,
      ...controlStories,
      ...sideStories,
      ...barStories,
    } as unknown as Record<string, { args?: Record<string, unknown> }>;
    for (const [name, fixture] of Object.entries(frame.fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args, name).toMatchObject(fixture);
      expect(Object.keys(story?.args ?? {}).sort(), name).toEqual(
        [...Object.keys(fixture), 'slots'].sort(),
      );
    }
  });
});
