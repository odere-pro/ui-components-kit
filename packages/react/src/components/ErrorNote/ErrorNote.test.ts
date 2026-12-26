import { describe, expect, it } from 'vitest';
import { renderHtml } from '../../test/render-html.ts';
import { errorNote } from '@odere-pro/ui-components-kit-core';
import { errorCircle20, textBulletListLtr16 } from '@odere-pro/ui-components-kit-icons';
import StoryIcon from '../../test/StoryIcon.tsx';
import ErrorNote from './ErrorNote.tsx';
import * as stories from './ErrorNote.stories.ts';

const iconOf = (svg: string) => ({ component: StoryIcon, props: { svg } });

const render = async (props: object, slots: Record<string, unknown> = {}) => {
  return renderHtml(ErrorNote, { props: { ...props }, slots });
};

const fixtures = errorNote.fixtures;

describe('K-5 ErrorNote shows an error at its place', () => {
  it('writes the icon, then the word in front of the message, the detail and the button', async () => {
    const html = await render(fixtures.default, { buttonIcon: iconOf(textBulletListLtr16) });
    const order = [
      `<span data-part="icon" aria-hidden="true">${errorCircle20}</span>`,
      '<strong data-part="word">Error.</strong> The run stopped because the database did not answer. Start the run again.</p>',
      '<p data-part="detail">Step 3 of 5, at 14:02</p>',
      `${textBulletListLtr16}<span data-part="label">Run again</span></button>`,
    ].map((text) => html.indexOf(text));
    expect(order).not.toContain(-1);
    expect(order).toEqual([...order].sort((one, two) => one - two));
  });

  it('gives the button the message as its context, and hides it until the behaviour binds', async () => {
    const html = await render(fixtures.default);
    const button = /<button[^>]*>/.exec(html)?.[0] ?? '';
    const message = /<p id="([^"]+)" data-part="message"/.exec(html)?.[1] ?? 'none';
    expect(button).toContain(`aria-describedby="${message}"`);
    expect(button).toContain('data-value="retry"');
    expect(button).toMatch(/\shidden/);
    expect(button).not.toContain('data-seal');
  });

  it('writes no detail and no button when the page gives none', async () => {
    const html = await render(fixtures.messageOnly ?? {});
    expect(html).not.toMatch(/<button|data-part="detail"/);
  });

  it('leaves the live region to the page', async () => {
    expect(await render(fixtures.default)).not.toMatch(/role=|aria-live/);
  });

  it('refuses an empty word and an empty message', async () => {
    for (const key of ['errorLabel', 'message'])
      await expect(render({ ...fixtures.default, [key]: ' ' })).rejects.toThrow(
        `ErrorNote: ${key}: the text is empty`,
      );
  });

  it('writes no style attribute and no inline handler', async () => {
    for (const fixture of Object.values(fixtures))
      expect(await render(fixture)).not.toMatch(/\sstyle=|\son\w+=/);
  });
});

describe('the ErrorNote stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, fixture] of Object.entries(fixtures))
      expect(named[name.charAt(0).toUpperCase() + name.slice(1)]?.args, name).toEqual(fixture);
  });
});
