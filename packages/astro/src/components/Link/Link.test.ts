import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { link } from '@odere-pro/ui-components-kit-core';
import { open16 } from '@odere-pro/ui-components-kit-icons';
import Link from './Link.astro';
import * as stories from './Link.stories.ts';

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  const html = await container.renderToString(Link, { props: { ...props } });
  const tag = /<a[^>]*>/.exec(html)?.[0] ?? '';
  return { html, tag };
};

describe('W21-9 Link renders a native link from its props', () => {
  it('writes the href and the label, and no variant, target, rel, style or handler', async () => {
    const { html, tag } = await render(link.fixtures.default);
    expect(tag).toBe('<a class="ui-link" href="#part-1">');
    expect(html).toMatch(/>Read the part<\/a>$/);
  });

  it('writes aria-current="page" for the current Link', async () => {
    const { tag } = await render(link.fixtures.current);
    expect(tag).toContain('aria-current="page"');
    expect(tag).not.toContain('data-variant');
  });

  it('opens an external Link in a new tab, with the icon and the new tab text after the label', async () => {
    const { html, tag } = await render(link.fixtures.external);
    expect(tag).toContain('target="_blank"');
    expect(tag).toContain('rel="noopener"');
    expect(html).toContain(
      `Example site${open16}<span class="ui-visually-hidden"> (opens in a new tab)</span></a>`,
    );
  });

  it('writes no icon and no new tab text when the Link is not external', async () => {
    const { html } = await render({ ...link.fixtures.default, externalHint: 'new tab' });
    expect(html).not.toContain('<svg');
    expect(html).not.toContain('ui-visually-hidden');
  });

  it('shows the slot labelContent in place of the label', async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(Link, {
      props: { href: '/a', label: 'the a rule' },
      slots: { labelContent: 'the <code>a</code> rule' },
    });
    expect(html).toContain('<a class="ui-link" href="/a">the <code>a</code> rule</a>');
  });

  it('draws an external Link with no new tab text, and refuses an empty label', async () => {
    const { html } = await render({ href: '/a', label: 'A', external: true });
    expect(html).toMatch(/target="_blank"[^>]*rel="noopener"/);
    expect(html).not.toContain('ui-visually-hidden');
    await expect(render({ href: '/a', label: '' })).rejects.toThrow(/label: the text is empty/);
  });
});

describe('W21-9 the stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, fixture] of Object.entries(link.fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args, name).toEqual(fixture);
    }
  });
});
