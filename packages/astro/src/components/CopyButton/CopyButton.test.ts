import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { copyButton } from '@odere-pro/ui-components-kit-core';
import { checkmark16, copy16, errorCircle16 } from '@odere-pro/ui-components-kit-icons';
import CopyButton from './CopyButton.astro';
import * as stories from './CopyButton.stories.ts';

const code = '<pre><code>make check</code></pre>';

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  return container.renderToString(CopyButton, {
    props: { ...props },
    slots: { default: code },
  });
};

describe('W21-11 CopyButton renders a hidden quiet button, the code block and a live region', () => {
  it('writes the button hidden until the behaviour binds, with the 3 result texts', async () => {
    const html = await render(copyButton.fixtures.default);
    expect(html).toContain('<div class="ui-copy-button" data-ui-copy>');
    const tag = /<button[^>]*>/.exec(html)?.[0] ?? '';
    expect(tag).toContain('class="ui-button"');
    expect(tag).toContain('type="button"');
    expect(tag).toContain('data-variant="plain"');
    expect(tag).toContain('data-label="Copy"');
    expect(tag).toContain('data-done="Copied"');
    expect(tag).toContain('data-error="Select the text"');
    expect(tag).toContain('data-error-label="Error"');
    expect(tag).toMatch(/\shidden[\s>]/);
  });

  it('writes the 3 icons, then the label, in the button, and the code block after it', async () => {
    const html = await render(copyButton.fixtures.default);
    expect(html).toContain(
      `${copy16}${checkmark16}${errorCircle16}<span data-ui-copy-label>Copy</span></button>${code}`,
    );
  });

  it('writes a polite live region with an empty VisuallyHidden span', async () => {
    const html = await render(copyButton.fixtures.default);
    expect(html).toContain(
      '<span data-ui-copy-live aria-live="polite"><span class="ui-visually-hidden"></span></span>',
    );
  });

  it('adds the description to the name of the button, after the label and one space', async () => {
    const html = await render(copyButton.fixtures.described);
    expect(html).toContain(
      '<span data-ui-copy-label>Copy</span> <span class="ui-visually-hidden">the check command</span></button>',
    );
  });

  it('writes the language between the button and the code block', async () => {
    const html = await render({ ...copyButton.fixtures.default, language: 'bash' });
    expect(html).toContain(`</button><span data-part="language">bash</span>${code}`);
    expect(await render(copyButton.fixtures.default)).not.toContain('data-part="language"');
  });

  it('marks a hidden label on the root and keeps the text of the label', async () => {
    const html = await render({ ...copyButton.fixtures.default, labelHidden: true });
    expect(html).toContain('<div class="ui-copy-button" data-ui-copy data-label-hidden>');
    expect(html).toContain('<span data-ui-copy-label>Copy</span></button>');
  });

  it('refuses an empty result text', async () => {
    await expect(
      render({ label: 'Copy', done: '', error: 'x', errorLabel: 'Error' }),
    ).rejects.toThrow(/done: the text is empty/);
  });
});

describe('W21-11 the stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: Record<string, unknown> }>;
    for (const [name, fixture] of Object.entries(copyButton.fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args, name).toMatchObject(fixture ?? {});
    }
  });
});
