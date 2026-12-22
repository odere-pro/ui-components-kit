import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { changePreview } from '@odere-pro/core';
import { checkmark16 } from '@odere-pro/icons';
import ChangePreview from './ChangePreview.astro';
import * as stories from './ChangePreview.stories.ts';

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  return container.renderToString(ChangePreview, { props: { ...props } });
};

const fixtures = changePreview.fixtures;
const attr = (tag: string, name: string) => new RegExp(`\\s${name}="([^"]+)"`).exec(tag)?.[1];
const tagOf = (html: string, pattern: RegExp) => pattern.exec(html)?.[0] ?? '';

describe('W24-CP-1 ChangePreview is a section named by its heading', () => {
  it('writes a section with aria-labelledby and an h3 with the title', async () => {
    const html = await render(fixtures.default);
    const section = tagOf(html, /<section[^>]*>/);
    const heading = tagOf(html, /<h3[^>]*>/);
    expect(section).toContain('class="ui-change-preview"');
    expect(section).toContain('data-ui-change-preview');
    expect(attr(section, 'aria-labelledby')).toBe(attr(heading, 'id'));
    expect(heading).toContain('tabindex="-1"');
    expect(html).toMatch(/<h3[^>]*>Count only the open orders<\/h3>/);
  });

  it('makes a unique id for the heading', async () => {
    const first = attr(tagOf(await render(fixtures.default), /<h3[^>]*>/), 'id');
    const second = attr(tagOf(await render(fixtures.default), /<h3[^>]*>/), 'id');
    expect(first).not.toBe(second);
  });

  it('writes the heading and the file name in one header, then one list of lines', async () => {
    const html = await render(fixtures.default);
    expect(html).toMatch(
      /<header><h3[^>]*>[^<]*<\/h3><p><code>src\/report\.ts<\/code><\/p><\/header>/,
    );
    expect(html).toContain('<ol role="list">');
    expect(html).toContain(
      '<li data-change="same"><span aria-hidden="true"></span><code>export function total(orders) {</code></li>',
    );
  });

  it('gives each changed line a hidden word for a screen reader and hides the sign (ID-Q8 A)', async () => {
    const html = await render(fixtures.default);
    expect(html).toContain(
      '<li data-change="removed"><span aria-hidden="true">- </span><span class="ui-visually-hidden">Removed</span><code>  return orders.length;</code></li>',
    );
    expect(html).toContain(
      '<li data-change="added"><span aria-hidden="true">+ </span><span class="ui-visually-hidden">Added</span><code>  return orders.filter(isOpen).length;</code></li>',
    );
  });

  it('writes only the heading when the change has no file name', async () => {
    const props = { ...fixtures.default, file: undefined };
    expect(await render(props)).toMatch(/<header><h3[^>]*>[^<]*<\/h3><\/header>/);
  });

  it('writes an empty list when the change has no line', async () => {
    const html = await render({ ...fixtures.default, lines: [] });
    expect(html).toContain('<ol role="list"></ol>');
  });
});

describe('W24-CP-2 ChangePreview has Apply as its one seal button and Discard as a quiet button', () => {
  it('writes 2 native buttons that point to the heading, hidden until the behaviour binds', async () => {
    const html = await render(fixtures.default);
    const heading = attr(tagOf(html, /<h3[^>]*>/), 'id');
    const apply = tagOf(html, /<button[^>]*data-value="apply"[^>]*>/);
    const discard = tagOf(html, /<button[^>]*data-value="discard"[^>]*>/);
    for (const tag of [apply, discard]) {
      expect(tag).toContain('class="ui-button"');
      expect(tag).toContain('type="button"');
      expect(attr(tag, 'aria-describedby')).toBe(heading);
    }
    expect(apply).toMatch(/\sdata-seal[\s>=]/);
    expect(discard).not.toContain('data-seal');
    expect(html.match(/data-seal/g)).toHaveLength(1);
    expect(html).toMatch(/<div data-ui-actions hidden>/);
    expect(html).toContain(`>${checkmark16}Apply</button>`);
    expect(html).toMatch(/>Discard<\/button>/);
  });

  it('writes no style attribute and no inline handler', async () => {
    for (const fixture of Object.values(fixtures)) {
      expect(await render(fixture)).not.toMatch(/\sstyle=|\son\w+=/);
    }
  });

  it('refuses an empty title', async () => {
    await expect(render({ ...fixtures.default, title: ' ' })).rejects.toThrow(
      /ChangePreview: title: the text is empty/,
    );
  });
});

describe('W24-CP-4 ChangePreview shows the decision (owner answer CP-Q3 A)', () => {
  it('writes the 2 words on the section, a hidden word and an empty status region', async () => {
    const html = await render(fixtures.default);
    const section = tagOf(html, /<section[^>]*>/);
    expect(attr(section, 'data-ui-accepted')).toBe('Applied');
    expect(attr(section, 'data-ui-rejected')).toBe('Discarded');
    expect(section).not.toContain('data-decision');
    expect(html).toMatch(/<p data-ui-word hidden><\/p>/);
    expect(html).toMatch(/<p class="ui-visually-hidden" role="status" data-ui-status><\/p>/);
  });

  it.each([
    ['accepted', 'Applied'],
    ['rejected', 'Discarded'],
  ])('a %s card shows its word and no button', async (decision, word) => {
    const html = await render(fixtures[decision]);
    expect(attr(tagOf(html, /<section[^>]*>/), 'data-decision')).toBe(decision);
    expect(html).toContain(`<p data-ui-word>${word}</p>`);
    expect(html).not.toContain('<button');
    expect(html).toMatch(/<h3[^>]*>Count only the open orders<\/h3>/);
  });

  it.each(['acceptedText', 'rejectedText', 'removedText', 'addedText'])(
    'refuses an empty %s',
    async (key) => {
      await expect(render({ ...fixtures.default, [key]: '' })).rejects.toThrow(
        new RegExp(`ChangePreview: ${key}: the text is empty`),
      );
    },
  );
});

describe('W24-CP-3 the stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, fixture] of Object.entries(fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args, name).toEqual(fixture);
    }
  });
});
