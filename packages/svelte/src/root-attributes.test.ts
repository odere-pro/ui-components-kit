import { describe, expect, it } from 'vitest';
import Badge from './components/Badge/Badge.svelte';
import { renderHtml } from './test/render-html.ts';

const classOf = async (value: unknown): Promise<string | undefined> =>
  /<span class="([^"]*)"/.exec(
    await renderHtml(Badge, { props: { label: 'New', class: value } }),
  )?.[1];

describe('the class of a component', () => {
  it.each([
    ['a text', 'wide late', 'ui-badge wide late'],
    ['a list with parts that are off', ['wide', false, ['late', undefined]], 'ui-badge wide late'],
    ['an object', { wide: true, late: false }, 'ui-badge wide'],
    ['a list with nothing on', [false], 'ui-badge'],
  ])('takes %s, as an element of Svelte does', async (_, given, shown) => {
    expect(await classOf(given)).toBe(shown);
  });
});
