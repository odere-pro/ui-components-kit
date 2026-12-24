import type { Component } from 'svelte';
import { render } from 'svelte/server';
import StoryHost from './StoryHost.svelte';
import StoryPage from './StoryPage.svelte';

type Options = { props?: object; slots?: Record<string, unknown> };

const BLOCK =
  '(?:article|aside|datalist|dd|dialog|div|dl|dt|fieldset|figcaption|figure|footer|h[1-6]|header|legend|li|main|nav|ol|option|p|pre|section|table|tbody|td|th|thead|tr|ul)';
const AFTER_BLOCK = new RegExp(`(</?${BLOCK}(?=[ >])[^<>]*>)\\s+(?=<)`, 'g');
const BEFORE_BLOCK = new RegExp(`>\\s+(?=</?${BLOCK}[ >])`, 'g');
const TAG_OR_END = /<\/?[a-z](?:"[^"]*"|[^">])*>|[>"]/gi;
const TEXT: Readonly<Record<string, string>> = { '>': '&gt;', '"': '&quot;' };
const KEEPS_EMPTY = /^(?:alt|value|href|src|id)$/;

export const plainHtml = (html: string): string =>
  html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(TAG_OR_END, (found) => TEXT[found] ?? found)
    .replace(AFTER_BLOCK, '$1')
    .replace(BEFORE_BLOCK, '>')
    .replace(/<[a-z][^<>]*>/g, (tag) =>
      tag
        .replace(/ ([\w-]+)=""/g, (all, name: string) =>
          KEEPS_EMPTY.test(name) ? all : ` ${name}`,
        )
        .replace(/^(<(?:br|hr|img|input|col)\b.*?) ?\/>$/s, '$1>'),
    );

export const renderHtml = async (
  component: Component<never>,
  { props = {}, slots = {} }: Options = {},
): Promise<string> =>
  plainHtml(
    render(StoryHost as Component<Record<string, unknown>>, {
      props: { component, args: { ...props, slots } },
    }).body,
  );

const DIVIDER = '<hr data-next-part>';

export const renderOnOnePage = async (
  component: Component<never>,
  pages: readonly Options[],
): Promise<string[]> =>
  render(StoryPage as unknown as Component<Record<string, unknown>>, {
    props: {
      component,
      pages: pages.map(({ props = {}, slots = {} }) => ({ ...props, slots })),
      divider: DIVIDER,
    },
  })
    .body.split(DIVIDER)
    .map(plainHtml);
