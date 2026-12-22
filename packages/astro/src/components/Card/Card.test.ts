import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { card } from '@odere-pro/core';
import Card from './Card.astro';
import * as stories from './Card.stories.ts';

const render = async (props: object, slots: Record<string, string> = {}) => {
  const container = await AstroContainer.create();
  return container.renderToString(Card, { props: { ...props }, slots });
};

describe('K-6 Card keeps the parts of one item together', () => {
  it('writes an article named by its heading, with the label, the title and the text', async () => {
    const html = await render(card.fixtures.default);
    const id = /aria-labelledby="([^"]+)"/.exec(html)?.[1];
    expect(html).toBe(
      `<article class="ui-card" data-part="root" aria-labelledby="${id}"><header><p class="ui-kicker">Run 41</p><h3 id="${id}" data-part="title">Count only the open orders</h3><p data-part="text">The agent read 12 files and changed 2 files.</p></header></article>`,
    );
  });

  it('writes no label, no text and no row of buttons when the page gives none', async () => {
    const html = await render(card.fixtures.titleOnly ?? {});
    expect(html).not.toMatch(/ui-kicker|data-part="(text|actions)"/);
  });

  it('puts the content after the text and the buttons at the end', async () => {
    const html = await render(card.fixtures.default, {
      default: '<pre>line</pre>',
      actions: '<button>Open</button>',
    });
    expect(html).toContain(
      '</header><pre>line</pre><div data-part="actions"><button>Open</button></div></article>',
    );
  });

  it.each([2, 4, 6])('takes the heading level %i of the page', async (level) => {
    const html = await render({ title: 'Runs', level });
    expect(html).toMatch(new RegExp(`<h${level} [^>]*>Runs</h${level}>`));
  });

  it('refuses an empty text and a level outside 2 to 6', async () => {
    await expect(render({ title: ' ', label: '' })).rejects.toThrow(
      'Card: title: the text is empty; label: the text is empty',
    );
    await expect(render({ title: 'Runs', level: 1 })).rejects.toThrow('Card: level: ');
  });

  it('writes no style attribute and no inline handler', async () => {
    for (const fixture of Object.values(card.fixtures))
      expect(await render(fixture)).not.toMatch(/\sstyle=|\son\w+=/);
  });
});

describe('the Card stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, fixture] of Object.entries(card.fixtures))
      expect(named[name.charAt(0).toUpperCase() + name.slice(1)]?.args, name).toEqual(fixture);
  });
});
