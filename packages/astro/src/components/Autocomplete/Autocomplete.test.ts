import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { autocomplete } from '@odere-pro/ui-components-kit-core';
import Autocomplete from './Autocomplete.astro';
import * as stories from './Autocomplete.stories.ts';
import { expectStories, idOf } from '../../test/render.ts';

const { fixtures } = autocomplete;

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  return container.renderToString(Autocomplete, { props: { ...props } });
};

const controlOf = (html: string) => /<input[^>]*>/.exec(html)?.[0] ?? '';

describe('K-4 Autocomplete renders an input that works with no script', () => {
  it('ties the input to its label, its help text and the native list of the options', async () => {
    const html = await render(fixtures.default);
    const source = /<datalist id="([^"]+)"/.exec(html)?.[1];
    expect(controlOf(html)).toContain(`list="${source}"`);
    expect(controlOf(html)).toContain(`aria-describedby="${idOf(html, 'help')}"`);
    expect(html).toContain(`for="${idOf(html, 'control')}">City</label>`);
    expect(html).toContain('<option value="Malmö"></option>');
  });

  it('gives no role of a drawn list before the script runs', async () => {
    expect(controlOf(await render(fixtures.default))).not.toMatch(
      /role=|aria-(expanded|controls|autocomplete)|autocomplete=/,
    );
  });

  it('names the list with the label, and holds 1 empty status region', async () => {
    const html = await render(fixtures.default);
    expect(html).toContain(`role="listbox" aria-labelledby="${idOf(html, 'label')}"`);
    expect(html.match(/role="status"/g)).toHaveLength(1);
    expect(html).toContain('<div class="ui-visually-hidden" role="status"></div>');
  });

  it('holds the hidden message of an unknown text only with optionsOnly', async () => {
    const html = await render(fixtures.optionsOnly);
    expect(html).toMatch(/<p data-part="message"[^>]*data-ui-unknown[^>]*hidden/);
    expect(html).toContain('Choose a city of the list.');
    const open = await render({ ...fixtures.optionsOnly, optionsOnly: false });
    expect(open).not.toContain('data-ui-unknown');
  });

  it('passes the value, required, disabled and autocomplete to the input', async () => {
    expect(controlOf(await render(fixtures.value))).toContain('value="Malmö"');
    expect(controlOf(await render(fixtures.invalid))).toMatch(/\srequired[\s>=]/);
    expect(controlOf(await render(fixtures.disabled))).toMatch(/\sdisabled[\s>=]/);
    const city = await render({ ...fixtures.default, autocomplete: 'address-level2' });
    expect(controlOf(city)).toContain('autocomplete="address-level2"');
  });

  it('writes no style attribute and no inline handler', async () => {
    for (const fixture of Object.values(fixtures))
      expect(await render(fixture)).not.toMatch(/\sstyle=|\son\w+=/);
  });

  it('takes the text of the empty list when optionsOnly has no message of its own', async () => {
    const html = await render({ ...fixtures.default, optionsOnly: true });
    expect(html).toContain('data-ui-unknown="No city of the list matches."');
  });

  it('refuses 2 options with the same text', async () => {
    await expect(render({ ...fixtures.default, options: ['Oslo', 'Oslo'] })).rejects.toThrow(
      'Autocomplete: options: 2 options have the same text',
    );
  });
});

expectStories(stories, fixtures);
