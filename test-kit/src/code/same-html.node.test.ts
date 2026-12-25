import { expect, test } from 'vitest';
import { shownHtml } from './same-html.ts';

test('the same page with other counted ids, style markers and comments is the same', () => {
  const one = '<!--[--><p id="ui-a-1" class="ui-a svelte-1abcde" data-astro-cid-x1>\n  Text\n</p>';
  const other = '<p id="ui-a-9f" class="ui-a svelte-9zyxwv" data-astro-cid-y2>Text</p><!--]-->';
  expect(shownHtml(one)).toBe(shownHtml(other));
});

test('another text, class, attribute or link between 2 parts is not the same', () => {
  const page = '<p id="ui-a-1" class="ui-a">Text</p><i aria-labelledby="ui-a-1"></i>';
  for (const [from, to] of [
    ['Text', 'Texts'],
    ['class="ui-a"', 'class="ui-b"'],
    ['<i ', '<i hidden '],
    ['aria-labelledby="ui-a-1"', 'aria-labelledby="ui-a-2"'],
  ] as const)
    expect(shownHtml(page.replace(from, to)), to).not.toBe(shownHtml(page));
});
