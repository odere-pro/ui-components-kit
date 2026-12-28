import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { inlineCommand } from '@odere-pro/ui-components-kit-core';
import { checkmark16, errorCircle16 } from '@odere-pro/ui-components-kit-icons';
import { expectStories } from '../../test/render.ts';
import InlineCommand from './InlineCommand.astro';
import * as stories from './InlineCommand.stories.ts';

const { fixtures } = inlineCommand;

const render = async (props: object): Promise<string> => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(InlineCommand, { props: { ...props } });
  return html.replace(/<script\b[\s\S]*$/, '').trim();
};

const code = (texts: string, inside: string) =>
  `<code class="ui-inline-command" data-part="root" data-ui-inline-command data-done="Copied" data-error="Select the text" data-error-label="Error"><span class="ui-visually-hidden" hidden>${texts} </span><code data-part="command">${inside}</code><span data-part="icon" aria-hidden="true">${checkmark16}${errorCircle16}</span><span data-part="result"></span></code><span class="ui-visually-hidden" data-part="live" aria-live="polite"></span>`;

describe('DS-1 InlineCommand renders a command in a sentence', () => {
  it.each(Object.entries(fixtures))(
    'writes a code element and no button for %s, as the page with no script shows it',
    async (_, fixture) => {
      expect(await render(fixture)).toBe(code('Copy', fixture.command));
    },
  );

  it('writes the command with no space at its ends', async () => {
    const html = await render({ ...fixtures.default, command: ' make check ' });
    expect(html).toContain('<code data-part="command">make check</code>');
  });

  it('keeps the class and the id of the page', async () => {
    const html = await render({ ...fixtures.default, class: 'end', id: 'run' });
    expect(html).toContain('class="ui-inline-command end"');
    expect(html).toContain('id="run"');
  });

  it.each([
    ['an empty command', { command: '' }, /InlineCommand:.*command/],
    ['a command of 2 lines', { command: 'make check\nmake test' }, /command: .*line break/],
    ['no label', { label: undefined }, /InlineCommand:.*label/],
  ])('refuses %s', async (_, props, message) => {
    await expect(render({ ...fixtures.default, ...props })).rejects.toThrow(message);
  });
});

expectStories(stories, fixtures);
