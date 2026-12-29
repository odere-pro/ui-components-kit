import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { tagField } from '@odere-pro/ui-components-kit-core';
import TagField from './TagField.astro';
import * as stories from './TagField.stories.ts';
import { expectStories, idOf } from '../../test/render.ts';

const { fixtures } = tagField;

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  return container.renderToString(TagField, { props: { ...props } });
};

const controlOf = (html: string) => /<input[^>]*>/.exec(html)?.[0] ?? '';

describe('K-4 TagField renders a text field that works with no script', () => {
  it('holds the entries as 1 text with the name of the form', async () => {
    const html = await render(fixtures.suggestions);
    expect(controlOf(html)).toContain('value="Stockholm, Malmö"');
    expect(controlOf(html)).toContain('name="city"');
    expect(html).toContain(`for="${idOf(html, 'control')}">Cities</label>`);
  });

  it('hides the entries and the Button, and gives no hidden input a name', async () => {
    const html = await render(fixtures.default);
    expect(html).toMatch(/<ul[^>]*data-part="entries"[^>]*\shidden/);
    expect(html).toMatch(/<button[^>]*\shidden[^>]*data-part="add"/);
    expect(html.match(/<input type="hidden"[^>]*>/g)).toHaveLength(3);
    expect(html).not.toMatch(/<input type="hidden"[^>]*name=/);
  });

  it('names the list with the label, and each entry with the text and what a press does', async () => {
    const html = await render(fixtures.default);
    expect(html).toContain(`data-part="entries" aria-labelledby="${idOf(html, 'label')}"`);
    expect(html).toMatch(/<button[^>]*data-variant="chip"[^>]*aria-label="Remove Returns"/);
    expect(html).toContain('<span data-part="label">Returns</span>');
  });

  it('draws the list of the suggestions only with suggestions', async () => {
    const html = await render(fixtures.suggestions);
    expect(controlOf(html)).toContain(`list="${/<datalist id="([^"]+)"/.exec(html)?.[1]}"`);
    expect(html).toContain('role="listbox"');
    const plain = await render(fixtures.default);
    expect(plain).not.toMatch(/datalist|listbox|\slist=/);
  });

  it('holds 1 empty status region, and the parts in the order of the spec', async () => {
    const html = await render({ ...fixtures.invalid, help: 'Press Enter.' });
    expect(html.match(/role="status"/g)).toHaveLength(1);
    const places = ['label', 'control', 'add', 'message', 'help', 'entries'].map((part) =>
      html.indexOf(`data-part="${part}"`),
    );
    expect(places).toEqual([...places].sort((a, b) => a - b));
  });

  it('writes no style attribute and no inline handler', async () => {
    for (const fixture of Object.values(fixtures))
      expect(await render(fixture)).not.toMatch(/\sstyle=|\son\w+=/);
  });

  it('refuses 2 equal entries', async () => {
    await expect(render({ ...fixtures.default, values: ['Lund', 'Lund'] })).rejects.toThrow(
      'TagField: values: 2 texts are the same',
    );
  });
});

expectStories(stories, fixtures);
