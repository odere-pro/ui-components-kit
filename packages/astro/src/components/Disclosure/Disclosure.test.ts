import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { disclosure } from '@odere-pro/ui-components-kit-core';
import { expectStories } from '../../test/render.ts';
import Disclosure from './Disclosure.astro';
import * as stories from './stories/Disclosure.stories.ts';

const { fixtures } = disclosure;
const slots = { default: '<p>The sum of each paid order.</p>' };

const render = async (props: object | undefined): Promise<string> => {
  const container = await AstroContainer.create();
  return (await container.renderToString(Disclosure, { props: { ...props }, slots })).trim();
};

describe('DS-1 Disclosure renders a native details', () => {
  it('writes the label and the hidden chevron in the summary, and the slot in the content', async () => {
    const html = await render(fixtures.default);
    expect(html).toMatch(/^<details class="ui-disclosure" data-part="root">/);
    expect(html).toMatch(
      /<summary data-part="trigger">\s*<span data-part="chevron" aria-hidden="true">\s*<svg/,
    );
    expect(html).toMatch(/<\/span>\s*<span>How the total is counted<\/span>\s*<\/summary>/);
    expect(html).toMatch(
      /<div data-part="content">\s*<p>The sum of each paid order\.<\/p>\s*<\/div>\s*<\/details>$/,
    );
  });

  it('is open at the start only with open', async () => {
    expect(await render(fixtures.open)).toMatch(/^<details [^>]*\bopen(="")?>/);
    expect(await render({ ...fixtures.open, open: false })).toBe(await render(fixtures.default));
  });

  it.each(Object.entries(fixtures))(
    'writes no style, no handler and no script for %s, so it opens with no script',
    async (_, fixture) => {
      expect(await render(fixture)).not.toMatch(/\sstyle=|\son\w+=|<script/);
    },
  );

  it('gives the name, the class and the id of the page to the root', async () => {
    const html = await render({ ...fixtures.default, name: 'faq', class: 'top', id: 'total' });
    const root = /^<details[^>]*>/.exec(html)?.[0];
    expect(root).toContain('class="ui-disclosure top"');
    expect(root).toContain('name="faq"');
    expect(root).toContain('id="total"');
  });

  it('refuses an empty label', async () => {
    await expect(render({ label: ' ' })).rejects.toThrow(/Disclosure:.*label/);
  });
});

expectStories(stories, fixtures);
