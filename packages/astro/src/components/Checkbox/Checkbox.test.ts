import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { checkbox } from '@odere-pro/ui-components-kit-core';
import { checkmark16 } from '@odere-pro/ui-components-kit-icons';
import Checkbox from './Checkbox.astro';
import * as stories from './Checkbox.stories.ts';

const { fixtures } = checkbox;

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(Checkbox, { props: { ...props } });
  return { html, input: /<input[^>]*>/.exec(html)?.[0] ?? '' };
};

describe('Checkbox renders a native check box in its label', () => {
  it('puts the box, the check and the text in one label', async () => {
    const { html, input } = await render(fixtures.default);
    expect(html).toMatch(/<label class="ui-checkbox" data-part="root">\s*<input[^>]*><svg/);
    expect(html).toContain(`${checkmark16}<span data-part="label">Open a pull request</span>`);
    expect(input).toContain('type="checkbox"');
    expect(input).toContain('name="pull-request"');
    expect(input).not.toMatch(/\s(checked|required|disabled|value)[\s>=]/);
  });

  it('writes the native checked, required, disabled and value only when they are set', async () => {
    expect((await render(fixtures.checked)).input).toMatch(/\schecked[\s>=]/);
    expect((await render(fixtures.required)).input).toMatch(/\srequired[\s>=]/);
    expect((await render(fixtures.disabled)).input).toMatch(/\sdisabled[\s>=]/);
    expect((await render({ ...fixtures.default, value: 'yes' })).input).toContain('value="yes"');
  });

  it('writes no style attribute, no inline handler and no role', async () => {
    for (const fixture of Object.values(fixtures))
      expect((await render(fixture)).html).not.toMatch(/\sstyle=|\son\w+=|\srole=/);
  });

  it('refuses an empty label', async () => {
    await expect(render({ label: '', name: 'a' })).rejects.toThrow(
      'Checkbox: label: the text is empty',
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
