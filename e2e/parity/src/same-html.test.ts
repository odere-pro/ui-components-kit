import { globSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { outline, ROWS } from './same-html.ts';

const grain = (id: string, link: string) =>
  `<svg><filter id="${id}"></filter><rect filter="url(#${link})"></rect></svg>`;

const styles = new URL('../../../packages/css/styles/components/', import.meta.url);
const css = globSync('*.css', { cwd: styles })
  .map((file) => readFileSync(new URL(file, styles), 'utf8'))
  .join('\n');

describe('the outline of a page', () => {
  it.each(ROWS)(
    'drops the space between 2 items of %s, because the style makes it a row',
    (row) => {
      const at = css.indexOf(`\n  ${row} {`);
      expect(css.slice(at, css.indexOf('}', at))).toContain('display: flex;');
    },
  );

  it('drops no text of a row, and no space of another element', () => {
    const group = (text: string) =>
      outline(`<i class="ui-button-group"><b>a</b>${text}<b>b</b></i>`);
    expect(group(' ')).toBe(group(''));
    expect(group(' or ')).not.toBe(group(''));
    expect(outline('<i><b>a</b> <b>b</b></i>')).not.toBe(outline('<i><b>a</b><b>b</b></i>'));
  });

  it('is the same when only the made ids differ', () => {
    expect(outline(grain('ui-grain-1', 'ui-grain-1'))).toBe(
      outline(grain('ui-grain-s2', 'ui-grain-s2')),
    );
  });

  it('differs when a link goes to another id', () => {
    expect(outline(grain('ui-grain-1', 'ui-grain-1'))).not.toBe(
      outline(grain('ui-grain-1', 'ui-grain-2')),
    );
  });

  it('drops the scope mark of an Astro style and keeps each other data attribute', () => {
    expect(outline('<p data-astro-cid-x1 data-state="done">a</p>')).toBe(
      outline('<p data-state="done">a</p>'),
    );
    expect(outline('<p data-state="done">a</p>')).not.toBe(outline('<p>a</p>'));
  });

  it('drops the scope class of a Svelte style and keeps each other class', () => {
    expect(outline('<p class="ui-lead svelte-1a2b3c">a</p>')).toBe(
      outline('<p class="ui-lead">a</p>'),
    );
    expect(outline('<p class="svelte-1a2b3c">a</p>')).toBe(outline('<p>a</p>'));
    expect(outline('<p class="ui-lead ui-svelte">a</p>')).not.toBe(
      outline('<p class="ui-lead">a</p>'),
    );
  });

  it('takes the counter out of the middle of a made id, and keeps each name', () => {
    const list = (id: string) => outline(`<ol id="${id}"></ol>`);
    expect(list('ui-inline-diff-hunk-38-0')).toBe(list('ui-inline-diff-hunk-s5-0'));
    expect(list('ui-field-control-b')).toBe(list('ui-field-control-s1'));
    expect(list('ui-card-heading-1')).not.toBe(list('ui-card-text-1'));
  });

  it('reads a raw end sign in a text as Astro writes it', () => {
    expect(outline('<p>a > b</p>')).toBe(outline('<p>a &gt; b</p>'));
    expect(outline('<p title="a > b">c</p>')).not.toBe(outline('<p title="a">c</p>'));
  });

  it('reads the address of an asset without the name of the library', () => {
    expect(outline('<img src="/packages/svelte/a.png">')).toBe(
      outline('<img src="/packages/astro/a.png">'),
    );
    expect(outline('<img src="/packages/svelte/a.png">')).not.toBe(
      outline('<img src="/packages/astro/b.png">'),
    );
  });

  it('reads an attribute that is on or off without its text', () => {
    expect(outline('<input multiple="true">')).toBe(outline('<input multiple="">'));
    expect(outline('<input multiple="">')).not.toBe(outline('<input>'));
    expect(outline('<input value="true">')).not.toBe(outline('<input value="">'));
  });
});
