import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { field, fieldTypes } from '@odere-pro/ui-components-kit-core';
import { errorCircle16 } from '@odere-pro/ui-components-kit-icons';
import Field from './Field.astro';
import * as textStories from './stories/Field.stories.ts';
import * as dateStories from './stories/FieldDate.stories.ts';
import * as numberStories from './stories/FieldNumber.stories.ts';
import * as searchStories from './stories/FieldSearch.stories.ts';
import { expectStories } from '../../test/render.ts';

const { fixtures } = field;

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  return container.renderToString(Field, { props: { ...props } });
};

const controlOf = (html: string) => /<input[^>]*>/.exec(html)?.[0] ?? '';
const idOf = (html: string, part: string) =>
  new RegExp(`data-part="${part}" id="([^"]+)"`).exec(html)?.[1];

const fixtureOf = (type: (typeof fieldTypes)[number]) => {
  if (type === 'datetime-local') return fixtures.datetimeLocal;
  return type === 'search' ? fixtures.searchType : fixtures[type];
};

describe('Field renders a label, a native control and the text under it', () => {
  it('ties the label and the help text to the input', async () => {
    const html = await render(fixtures.default);
    const control = controlOf(html);
    expect(control).toMatch(/^<input/);
    expect(control).toContain('type="text"');
    expect(control).toContain('name="agent"');
    expect(control).toContain('value="agent-2"');
    expect(html).toContain(`for="${idOf(html, 'control')}">Agent name</label>`);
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

  it('reads an empty optional text as no text', async () => {
    const html = await render({ label: 'A', name: 'a', help: '', message: ' ', autocomplete: '' });
    expect(html).not.toMatch(/data-part="(help|message)"|aria-|autocomplete/);
  });

  it('passes the type, autocomplete, required and disabled to the control', async () => {
    for (const type of fieldTypes) {
      const fixture = fixtureOf(type);
      expect(controlOf(await render(fixture))).toContain(`type="${type}"`);
    }
    expect(controlOf(await render(fixtures.email))).toContain('autocomplete="email"');
    expect(controlOf(await render(fixtures.required))).toMatch(/\srequired[\s>=]/);
    expect(controlOf(await render(fixtures.disabled))).toMatch(/\sdisabled[\s>=]/);
    expect(controlOf(await render(fixtures.default))).not.toMatch(
      /\s(required|disabled|autocomplete)[\s>=]/,
    );
  });

  it('passes the limits to the control, and writes none without them', async () => {
    expect(controlOf(await render(fixtures.number))).toContain('min="1" max="8"');
    expect(controlOf(await render(fixtures.time))).toContain('step="900"');
    expect(controlOf(await render(fixtures.default))).not.toMatch(/\s(min|max|step)=/);
    await expect(render({ ...fixtures.default, max: '8' })).rejects.toThrow(
      'Field: max: the type "text" has no max',
    );
  });

  it('writes no style attribute and no inline handler', async () => {
    for (const fixture of Object.values(fixtures))
      expect(await render(fixture)).not.toMatch(/\sstyle=|\son\w+=/);
  });

  it('shows a message with no word after its icon, and marks the control as invalid', async () => {
    const html = await render({ label: 'A', name: 'a', message: 'Use b.' });
    expect(html).toContain('aria-invalid="true"');
    expect(html).toMatch(/<p data-part="message"[^>]*>\s*<svg[\s\S]*<\/svg><span>Use b\.<\/span>/);
    expect(html).not.toContain('data-part="word"');
  });
});

expectStories(
  {
    ...textStories,
    Number: numberStories.Default,
    Date: dateStories.Default,
    Time: dateStories.Time,
    DatetimeLocal: dateStories.DatetimeLocal,
    SearchType: searchStories.Default,
  },
  fixtures,
);
