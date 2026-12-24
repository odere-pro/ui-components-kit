import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import FormMessages from '../test/FormMessages.astro';

const render = async (from: 'server' | 'script'): Promise<string> => {
  const container = await AstroContainer.create();
  const [server = '', script = ''] = (await container.renderToString(FormMessages)).split(
    '<div data-from="script"',
  );
  return from === 'server' ? server : script;
};

const messagesOf = (html: string) => html.match(/<p data-part="message"[^>]*>/g) ?? [];

describe('a form part with an invalidLabel and no message', () => {
  it('holds a hidden message in each of the 8 parts', async () => {
    const messages = messagesOf(await render('script'));
    expect(messages).toHaveLength(8);
    for (const message of messages) expect(message).toContain(' hidden');
  });

  it('is not invalid, and no control names the hidden message', async () => {
    const html = await render('script');
    expect(html).not.toMatch(/aria-invalid|data-invalid/);
    const named = [...html.matchAll(/aria-describedby="([^"]*)"/g)].flatMap(
      ([, ids]) => ids?.split(' ') ?? [],
    );
    expect(named.length).toBeGreaterThan(0);
    expect(named.filter((id) => id.includes('message'))).toEqual([]);
  });

  it('shows the message that the page gives', async () => {
    const messages = messagesOf(await render('server'));
    expect(messages).toHaveLength(8);
    for (const message of messages) expect(message).not.toContain('hidden');
  });
});
