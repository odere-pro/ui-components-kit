import { describe, expect, it } from 'vitest';
import { renderHtml } from '../../test/render-html.ts';
import { chatBubble } from '@odere-pro/ui-components-kit-core';
import ChatBubble from './ChatBubble.svelte';
import * as stories from './ChatBubble.stories.ts';

const { fixtures } = chatBubble;
const message = '<p>Count only the open orders.</p>';

const render = async (props: object | undefined, slot = message) => {
  return renderHtml(ChatBubble, {
    props: { ...props },
    slots: { default: slot },
  });
};

describe('ChatBubble renders a message with the word for its writer', () => {
  it('reads the author first, then the message', async () => {
    const html = await render(fixtures.default);
    expect(html).toMatch(
      /<div data-part="bubble"><span class="ui-visually-hidden" data-part="author">You<\/span><p>Count only the open orders.<\/p>/,
    );
    expect(await render(fixtures.default, 'Count only the open orders.')).toContain(
      'data-part="author">You</span> Count only the open orders.</div>',
    );
    expect(html).not.toContain('data-new');
  });

  it('marks only a message that the page added after the load', async () => {
    expect(await render(fixtures.isNew)).toMatch(
      /<div class="ui-chat-bubble" data-part="root" data-new/,
    );
  });

  it('sets no live region, no style attribute and no inline handler', async () => {
    for (const fixture of Object.values(fixtures))
      expect(await render(fixture)).not.toMatch(/\s(style|role|aria-live|on\w+)=/);
  });

  it('refuses an empty author', async () => {
    await expect(render({ author: '' })).rejects.toThrow('ChatBubble: author: the text is empty');
  });
});

describe('the stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture in its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, fixture] of Object.entries(fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args, name).toMatchObject(fixture);
    }
  });
});
