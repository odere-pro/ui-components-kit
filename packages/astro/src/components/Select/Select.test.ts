import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { select } from '@odere-pro/ui-components-kit-core';
import { chevronDown16 } from '@odere-pro/ui-components-kit-icons';
import Select from './Select.astro';
import * as stories from './Select.stories.ts';
import { expectStories, idOf } from '../../test/render.ts';

const { fixtures } = select;

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  return container.renderToString(Select, { props: { ...props } });
};

const controlOf = (html: string) => /<select[^>]*>/.exec(html)?.[0] ?? '';

describe('K-4 Select renders a label, a native select and the text under it', () => {
  it('ties the label to the select, and shows the options and the chevron', async () => {
    const html = await render({ ...fixtures.default, value: 'small' });
    expect(controlOf(html)).toContain('name="model"');
    expect(html).toContain(`for="${idOf(html, 'control')}">Model</label>`);
    expect(html).toMatch(/<option value="default">Default<\/option>/);
    expect(html).toContain('<option value="small" selected>Small</option>');
    expect(html).toContain(`<span data-part="chevron">${chevronDown16}</span>`);
  });

  it('K-4 describes the select with the message first, then with the help text', async () => {
    const html = await render(fixtures.invalid);
    expect(controlOf(html)).toContain('aria-invalid="true"');
    expect(controlOf(html)).toContain(
      `aria-describedby="${idOf(html, 'message')} ${idOf(html, 'help')}"`,
    );
  });

  it('passes required, disabled and autocomplete, and reads an empty text as no text', async () => {
    expect(controlOf(await render(fixtures.required))).toMatch(/\srequired[\s>=]/);
    expect(controlOf(await render(fixtures.disabled))).toMatch(/\sdisabled[\s>=]/);
    const country = await render({ ...fixtures.default, autocomplete: 'country' });
    expect(controlOf(country)).toContain('autocomplete="country"');
    const html = await render({ ...fixtures.default, help: '', message: '', autocomplete: '' });
    expect(html).not.toMatch(/data-part="(help|message)"|aria-(invalid|describedby)|autocomplete/);
  });

  it('writes no style attribute and no inline handler', async () => {
    for (const fixture of Object.values(fixtures))
      expect(await render(fixture)).not.toMatch(/\sstyle=|\son\w+=/);
  });

  it('refuses a value that is no option', async () => {
    await expect(render({ ...fixtures.default, value: 'huge' })).rejects.toThrow(
      'Select: value: no option has the value "huge"',
    );
  });
});

expectStories(stories, fixtures);
