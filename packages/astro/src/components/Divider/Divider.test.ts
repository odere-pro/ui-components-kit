import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import Divider from './Divider.astro';

const render = async (props: object = {}): Promise<string> => {
  const container = await AstroContainer.create();
  return (await container.renderToString(Divider, { props: { ...props } })).trim();
};

describe('Divider renders a native hr', () => {
  it('has its class and no text', async () => {
    expect(await render()).toBe('<hr class="ui-divider">');
  });

  it('keeps the class and the id of the page', async () => {
    const html = await render({ class: 'topic', id: 'line' });
    expect(html).toContain('class="ui-divider topic"');
    expect(html).toContain('id="line"');
  });
});
