import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { checkboxGroup } from '@odere-pro/ui-components-kit-core';
import { errorCircle16 } from '@odere-pro/ui-components-kit-icons';
import CheckboxGroup from './CheckboxGroup.astro';
import * as stories from './CheckboxGroup.stories.ts';

const { fixtures } = checkboxGroup;
const { label, name, options } = fixtures.default;
const least = { label, name, options };

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(CheckboxGroup, { props: { ...props } });
  return {
    html,
    root: /<fieldset[^>]*>/.exec(html)?.[0] ?? '',
    inputs: [...html.matchAll(/<input[^>]*>/g)].map(([tag]) => tag),
  };
};

const checkedIn = (inputs: string[]) =>
  inputs
    .filter((tag) => /\schecked[\s>=]/.test(tag))
    .map((tag) => /value="([^"]*)"/.exec(tag)?.[1]);

const idOf = (html: string, part: string) =>
  new RegExp(`<p data-part="${part}" id="([^"]+)"`).exec(html)?.[1];

describe('CheckboxGroup renders a native fieldset with its legend', () => {
  it('gives each option the same name, its own value and its label', async () => {
    const { html, inputs } = await render(fixtures.default);
    expect(html).toContain(`<legend data-part="label">${label}</legend>`);
    expect(inputs).toHaveLength(options.length);
    for (const [index, option] of options.entries()) {
      expect(inputs[index]).toContain('type="checkbox"');
      expect(inputs[index]).toContain(`name="${name}"`);
      expect(inputs[index]).toContain(`value="${option.value}"`);
      expect(html).toContain(`<span data-part="label">${option.label}</span>`);
    }
  });

  it('checks the box of each value, and none with no value', async () => {
    expect(checkedIn((await render(fixtures.default)).inputs)).toEqual(['store-1', 'store-3']);
    expect(checkedIn((await render(fixtures.noChoice)).inputs)).toEqual([]);
  });

  it('requires no box, and keeps the native role of the fieldset', async () => {
    for (const fixture of Object.values(fixtures)) {
      const { root, inputs } = await render(fixture);
      expect(root).not.toMatch(/\s(role|aria-required|aria-invalid)=/);
      for (const input of inputs) expect(input).not.toMatch(/\srequired[\s>=]/);
    }
  });

  it('disables the full group on the fieldset, and 1 option on its input', async () => {
    const all = await render(fixtures.disabled);
    expect(all.root).toMatch(/\sdisabled[\s>=]/);
    const one = await render(fixtures.disabledOption);
    expect(one.root).not.toMatch(/\sdisabled[\s>=]/);
    expect(one.inputs.map((tag) => /\sdisabled[\s>=]/.test(tag))).toEqual([true, false, false]);
  });

  it('describes the group with the message first, then the help text', async () => {
    const { html, root } = await render(fixtures.invalid);
    const [message, help] = [idOf(html, 'message'), idOf(html, 'help')];
    expect(message).toBeDefined();
    expect(root).toContain(`aria-describedby="${message} ${help}"`);
    expect(html.indexOf('data-part="message"')).toBeLessThan(html.indexOf('data-part="help"'));
    expect(html).toContain(errorCircle16);
    expect(html).toMatch(/<span data-part="word">Invalid\.<\/span> No /);
  });

  it('takes an empty optional text as no text', async () => {
    const empty = await render({ ...least, help: '', message: ' ', invalidLabel: '' });
    expect(empty.html).not.toMatch(/data-part="(help|message|word)"/);
    expect(empty.root).not.toMatch(/aria-(describedby|invalid)/);
  });

  it('renders with each optional prop alone', async () => {
    const alone = await render({ ...least, message: 'Choose again.' });
    expect(alone.html).toContain('Choose again.');
    expect(alone.html).not.toContain('data-part="word"');
    const ready = await render({ ...least, invalidLabel: 'Invalid.' });
    expect(ready.html).toMatch(/<p data-part="message"[^>]* hidden>/);
    expect(ready.root).not.toMatch(/aria-(describedby|invalid)/);
    expect(checkedIn((await render({ ...least, values: ['year'] })).inputs)).toEqual([]);
  });

  it('writes no style attribute and no inline handler', async () => {
    for (const fixture of Object.values(fixtures))
      expect((await render(fixture)).html).not.toMatch(/\sstyle=|\son\w+=/);
  });

  it('refuses a list with no option', async () => {
    await expect(render({ ...least, options: [] })).rejects.toThrow(
      'CheckboxGroup: options: the list has no option',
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
