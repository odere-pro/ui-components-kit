import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { option } from '@odere-pro/ui-components-kit-core';
import Option from './Option.astro';
import * as stories from './Option.stories.ts';

const { fixtures } = option;

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(Option, { props: { ...props } });
  return { html, input: /<input[^>]*>/.exec(html)?.[0] ?? '' };
};

describe('Option renders a native radio button in its label', () => {
  it('puts the button and the text in one label', async () => {
    const { html, input } = await render(fixtures.default);
    expect(html).toMatch(
      /<label class="ui-option" data-part="root">\s*<input[^>]*><span data-part="label">Each week</,
    );
    expect(input).toContain('type="radio"');
    expect(input).toContain('name="rhythm"');
    expect(input).toContain('value="week"');
    expect(input).not.toMatch(/\s(checked|required|disabled)[\s>=]/);
  });

  it('writes the native checked, required and disabled only when they are set', async () => {
    expect((await render(fixtures.checked)).input).toMatch(/\schecked[\s>=]/);
    expect((await render(fixtures.required)).input).toMatch(/\srequired[\s>=]/);
    expect((await render(fixtures.disabled)).input).toMatch(/\sdisabled[\s>=]/);
  });

  it('writes no style attribute, no inline handler and no role', async () => {
    for (const fixture of Object.values(fixtures))
      expect((await render(fixture)).html).not.toMatch(/\sstyle=|\son\w+=|\srole=/);
  });

  it('refuses an empty label', async () => {
    await expect(render({ label: '', name: 'a', value: 'b' })).rejects.toThrow(
      'Option: label: the text is empty',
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
