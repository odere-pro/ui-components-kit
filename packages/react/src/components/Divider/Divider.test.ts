import { renderHtml } from '../../test/render-html.ts';
import { describe, expect, it } from 'vitest';
import Divider from './Divider.tsx';

const render = async (props: object = {}): Promise<string> => {
  return (await renderHtml(Divider, { props: { ...props } })).trim();
};

describe('Divider renders a native hr', () => {
  it('has its class and no text', async () => {
    expect(await render()).toBe('<hr class="ui-divider">');
  });

  it('keeps the class and the id of the page', async () => {
    const html = await render({ className: 'topic', id: 'line' });
    expect(html).toContain('class="ui-divider topic"');
    expect(html).toContain('id="line"');
  });
});
