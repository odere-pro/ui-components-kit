import { renderHtml } from '../../test/render-html.ts';
import { quote } from '@odere-pro/ui-components-kit-core';
import { describe, expect, it } from 'vitest';
import Quote from './Quote.svelte';
import * as stories from './Quote.stories.ts';

const render = async (props: object, slot = ''): Promise<string> => {
  const html = await renderHtml(Quote, {
    props: { ...props },
    slots: { default: slot },
  });
  return html.trim();
};

describe('Quote renders a native blockquote', () => {
  it('writes its text as 1 paragraph, then the slot', async () => {
    expect(await render({ text: 'a' })).toBe('<blockquote class="ui-quote"><p>a</p></blockquote>');
    expect(await render({ text: 'a' }, '<p>b</p>')).toContain('<p>a</p><p>b</p>');
  });

  it('writes no empty paragraph', async () => {
    const html = '<blockquote class="ui-quote"><p>b</p></blockquote>';
    expect(await render({}, '<p>b</p>')).toBe(html);
    expect(await render({ text: ' ' }, '<p>b</p>')).toBe(html);
  });

  it('shows a tag in a text as text', async () => {
    expect(await render({ text: '<b>a</b>' })).toContain('<p>&lt;b&gt;a&lt;/b&gt;</p>');
  });
});

describe('the stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    expect(stories.Default.args).toBe(quote.fixtures.default);
    expect(stories.Long.args).toBe(quote.fixtures.long);
  });
});
