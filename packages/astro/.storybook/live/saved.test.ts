import { describe, expect, it } from 'vitest';
import { markEdited, isEdited } from './edited.ts';
import { scriptsOfStories } from './saved.ts';
import { extrasOf, markupOf } from './story.ts';

const REAL =
  '<style>p {}</style><script type="module" src="./_astro/Card.abc.js"></script><p id="ui-card-6n" class="ui-card">Orders</p>';
const LIVE = '<script type="module" src="/src/Card.astro?script"></script>';
const requests = { a: { component: 'Card' } };

const check = (live: string, known: typeof requests | object = requests) =>
  scriptsOfStories({ a: REAL }, known as typeof requests, async () => live);

describe('the build compares the browser renderer with Astro', () => {
  it('gives the built file of each script when the HTML is the same', async () => {
    expect(await check(`${LIVE}<p id="ui-card-1" class="ui-card">Orders</p>`)).toEqual({
      '/src/Card.astro?script': '<script type="module" src="./_astro/Card.abc.js"></script>',
    });
  });

  it('stops on another text, another class, a lost script and a lost request', async () => {
    await expect(check(`${LIVE}<p id="ui-card-1" class="ui-card">Order</p>`)).rejects.toThrow(
      /a: the browser draws .*Order<.* and Astro draws .*Orders</,
    );
    await expect(check(`${LIVE}<p id="ui-card-1" class="ui-box">Orders</p>`)).rejects.toThrow(
      'ui-box',
    );
    await expect(check('<p id="ui-card-1" class="ui-card">Orders</p>')).rejects.toThrow(
      'a: 0 scripts in the browser, 1 in Astro',
    );
    await expect(check(LIVE, {})).rejects.toThrow('a: the build left no render request');
  });

  it('stops when the build saved no story', async () => {
    await expect(scriptsOfStories({}, {}, async () => '')).rejects.toThrow('saved no story');
  });
});

describe('a story keeps its styles and scripts', () => {
  it('splits the HTML in the markup and the other tags', () => {
    expect(markupOf(REAL)).toBe('<p id="ui-card-6n" class="ui-card">Orders</p>');
    expect(extrasOf(REAL)).toHaveLength(2);
  });

  it('is changed only while its values differ from the start', () => {
    markEdited({ id: 'a', args: { label: 'New' }, initialArgs: { label: 'Save' } });
    expect([isEdited('a'), isEdited('b')]).toEqual([true, false]);
    markEdited({ id: 'a', args: { label: 'Save' }, initialArgs: { label: 'Save' } });
    expect(isEdited('a')).toBe(false);
  });
});
