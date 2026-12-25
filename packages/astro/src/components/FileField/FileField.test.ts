import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { fileField } from '@odere-pro/ui-components-kit-core';
import FileField from './FileField.astro';
import * as stories from './FileField.stories.ts';
import { expectStories, idOf } from '../../test/render.ts';

const { fixtures } = fileField;

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  return container.renderToString(FileField, { props: { ...props } });
};

const controlOf = (html: string) => /<input[^>]*>/.exec(html)?.[0] ?? '';

describe('K-4 FileField renders a label, a native file input and the text under it', () => {
  it('ties the label to a native file input', async () => {
    const html = await render(fixtures.default);
    expect(html).toContain(`for="${idOf(html, 'control')}">List of the orders</label>`);
    expect(controlOf(html)).toContain('type="file" name="orders" accept=".csv,text/csv"');
  });

  it('takes 1 file, or more files with multiple', async () => {
    expect(controlOf(await render(fixtures.default))).not.toMatch(/\smultiple[\s>=]/);
    expect(controlOf(await render(fixtures.multiple))).toMatch(/\smultiple[\s>=]/);
    expect(controlOf(await render(fixtures.required))).not.toContain('accept');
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
