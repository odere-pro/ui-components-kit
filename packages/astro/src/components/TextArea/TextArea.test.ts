import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { textArea } from '@odere-pro/ui-components-kit-core';
import TextArea from './TextArea.astro';
import * as stories from './TextArea.stories.ts';
import { expectStories, idOf } from '../../test/render.ts';

const { fixtures } = textArea;

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  return container.renderToString(TextArea, { props: { ...props } });
};

const controlOf = (html: string) => /<textarea[^>]*>/.exec(html)?.[0] ?? '';

describe('K-4 TextArea renders a label, a native textarea and the text under it', () => {
  it('ties the label to the control, and shows the value with no white space around it', async () => {
    const html = await render(fixtures.default);
    expect(html).toContain(`for="${idOf(html, 'control')}">What the report must answer</label>`);
    expect(controlOf(html)).toContain('name="question"');
    expect(html).toContain('>Which stores have open orders?</textarea>');
    expect(await render(fixtures.required)).toContain('></textarea>');
  });

  it('has 3 rows, or the number of the prop rows', async () => {
    expect(controlOf(await render(fixtures.default))).toContain('rows="3"');
    const html = await render(fixtures.rows);
    expect(controlOf(html)).toContain('rows="2" autocomplete="street-address"');
    await expect(render({ ...fixtures.default, rows: 1 })).rejects.toThrow('TextArea: rows: 1 is');
  });

  it('keeps a first empty line, and reads a tag in the value as a text', async () => {
    expect(await render({ ...fixtures.default, value: '\nNorth' })).toContain(
      '>\n\nNorth</textarea>',
    );
    const html = await render({ ...fixtures.default, value: '</textarea><b>x</b>' });
    expect(html).toContain('&lt;/textarea&gt;&lt;b&gt;x&lt;/b&gt;</textarea>');
  });

  it('describes the control with the message first, then with the help text', async () => {
    const html = await render(fixtures.invalid);
    expect(controlOf(html)).toContain('aria-invalid="true"');
    expect(controlOf(html)).toContain(
      `aria-describedby="${idOf(html, 'message')} ${idOf(html, 'help')}"`,
    );
  });

  it('passes required and disabled, and reads an empty text as no text', async () => {
    expect(controlOf(await render(fixtures.required))).toMatch(/\srequired[\s>=]/);
    expect(controlOf(await render(fixtures.disabled))).toMatch(/\sdisabled[\s>=]/);
    const html = await render({ label: 'A', name: 'a', help: '', message: ' ' });
    expect(html).not.toMatch(/data-part="(help|message)"|aria-|\s(required|disabled)[\s>=]/);
  });

  it('writes no style attribute and no inline handler', async () => {
    for (const fixture of Object.values(fixtures))
      expect(await render(fixture)).not.toMatch(/\sstyle=|\son\w+=/);
  });
});

expectStories(stories, fixtures);
