import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { field, fieldTypes } from '@odere-pro/core';
import { chevronDown16, errorCircle16 } from '@odere-pro/icons';
import Field from './Field.astro';
import * as stories from './Field.stories.ts';

const { fixtures } = field;

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  return container.renderToString(Field, { props: { ...props } });
};

const controlOf = (html: string) => /<(?:input|select)[^>]*>/.exec(html)?.[0] ?? '';
const idOf = (html: string, part: string) =>
  new RegExp(`data-part="${part}" id="([^"]+)"`).exec(html)?.[1];

describe('Field renders a label, a native control and the text under it', () => {
  it('ties the label and the help text to the input', async () => {
    const html = await render(fixtures.default);
    const control = controlOf(html);
    expect(control).toMatch(/^<input/);
    expect(control).toContain('type="text"');
    expect(control).toContain('name="agent"');
    expect(control).toContain('value="agent-2"');
    expect(html).toContain(
      `<label data-part="label" for="${idOf(html, 'control')}">Agent name</label>`,
    );
    expect(control).toContain(`aria-describedby="${idOf(html, 'help')}"`);
    expect(control).not.toContain('aria-invalid');
    expect(html).not.toContain('data-part="message"');
  });

  it('K-4 shows the icon and the word, then the message, and keeps the help text', async () => {
    const html = await render(fixtures.invalid);
    const control = controlOf(html);
    expect(control).toContain('aria-invalid="true"');
    expect(control).toContain(`aria-describedby="${idOf(html, 'message')} ${idOf(html, 'help')}"`);
    expect(html).toContain(errorCircle16);
    expect(html).toContain(
      '<span data-part="word">Invalid.</span> A branch name has no spaces. Use a hyphen.',
    );
    expect(html.indexOf('data-part="message"')).toBeLessThan(html.indexOf('data-part="help"'));
  });

  it('renders a native select with its options and the chevron', async () => {
    const html = await render({ ...fixtures.select, value: 'small' });
    expect(controlOf(html)).toMatch(/^<select/);
    expect(html).toMatch(/<option value="default">Default<\/option>/);
    expect(html).toMatch('<option value="small" selected>Small</option>');
    expect(html).toContain(`<span data-part="chevron">${chevronDown16}</span>`);
    expect(await render(fixtures.default)).not.toContain('data-part="chevron"');
  });

  it('passes the type, autocomplete, required and disabled to the control', async () => {
    for (const type of fieldTypes)
      expect(controlOf(await render(fixtures[type]))).toContain(`type="${type}"`);
    expect(controlOf(await render(fixtures.email))).toContain('autocomplete="email"');
    expect(controlOf(await render(fixtures.required))).toMatch(/\srequired[\s>=]/);
    expect(controlOf(await render(fixtures.disabled))).toMatch(/\sdisabled[\s>=]/);
    expect(controlOf(await render(fixtures.default))).not.toMatch(
      /\s(required|disabled|autocomplete)[\s>=]/,
    );
  });

  it('writes no style attribute and no inline handler', async () => {
    for (const fixture of Object.values(fixtures))
      expect(await render(fixture)).not.toMatch(/\sstyle=|\son\w+=/);
  });

  it('refuses a message with no word', async () => {
    await expect(render({ label: 'A', name: 'a', message: 'Use b.' })).rejects.toThrow(
      'Field: invalidLabel: a message needs the word in front of it',
    );
  });
});

describe('the stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, fixture] of Object.entries(fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args, name).toEqual(fixture);
    }
  });
});
