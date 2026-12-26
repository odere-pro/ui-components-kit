import { describe, expect, it } from 'vitest';
import { renderHtml } from '../../test/render-html.ts';
import { toast } from '@odere-pro/ui-components-kit-core';
import { arrowUndo16, dismiss16 } from '@odere-pro/ui-components-kit-icons';
import Icon from '../../Icon.tsx';
import Toast from './Toast.tsx';
import * as stories from './Toast.stories.ts';

const { fixtures } = toast;

const render = async (props: object | undefined, buttonIcon?: string) => {
  const icon = { component: Icon, props: { svg: buttonIcon } };
  const slots = buttonIcon === undefined ? {} : { slots: { buttonIcon: icon } };
  return renderHtml(Toast, { props: { ...props }, ...slots });
};

const rootOf = (html: string) => /<div[^>]*data-ui-toast[^>]*>/.exec(html)?.[0] ?? '';
const buttonsOf = (html: string) => html.match(/<button[^>]*>/g) ?? [];

describe('K-4 Toast renders a region that is on the page from the start', () => {
  it('writes the empty region with no message, and 2 hidden buttons', async () => {
    const html = await render(fixtures.empty);
    expect(rootOf(html)).not.toContain('data-open');
    expect(rootOf(html)).not.toContain('hidden');
    expect(html).toContain('<div data-part="message" role="status"></div>');
    for (const button of buttonsOf(html)) expect(button).toMatch(/\shidden[\s>]/);
  });

  it('writes the message in the region, and the buttons outside it', async () => {
    const html = await render(fixtures.default);
    expect(rootOf(html)).toContain('data-open');
    expect(html).toContain('<div data-part="message" role="status">Run stopped</div>');
    expect(html).toContain('<span data-ui-toast-label>Undo</span>');
    expect(html).toContain('<span data-part="mark" aria-hidden="true"></span>');
  });

  it('writes the action first, then the button that closes, with an icon alone', async () => {
    const html = await render(fixtures.default, arrowUndo16);
    const [action, close] = buttonsOf(html);
    expect(action).toContain('data-value="action"');
    expect(close).toMatch(/data-icon-alone.*data-value="dismiss"/);
    expect(html).toContain(arrowUndo16);
    expect(html).toContain(`${dismiss16}<span class="ui-visually-hidden">Close</span>`);
  });

  it('shows nothing for an action with no message', async () => {
    const html = await render({ closeLabel: 'Close', actionLabel: 'Undo' });
    expect(html).not.toContain('data-open');
    expect(html.match(/<button[^>]*\shidden/g)).toHaveLength(2);
  });
});

describe('K-4 the stories of the Toast come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: Record<string, unknown> }>;
    for (const [name, fixture] of Object.entries(fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args, name).toMatchObject(fixture ?? {});
    }
  });
});
