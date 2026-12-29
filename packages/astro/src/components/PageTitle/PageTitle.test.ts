import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { pageTitle } from '@odere-pro/ui-components-kit-core';
import PageTitle from './PageTitle.astro';
import * as stories from './stories/PageTitle.stories.ts';

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  return container.renderToString(PageTitle, { props: { ...props } });
};

describe('S-1 PageTitle renders the one title of an app screen', () => {
  it('writes one h1 in a native header, with the text of the title', async () => {
    const html = await render(pageTitle.fixtures.default);
    expect(html).toMatch(/^<header class="ui-page-title" data-part="root">/);
    expect(html.match(/<h1\b/g)).toHaveLength(1);
    expect(html).toContain('<h1 data-part="title">Open orders</h1>');
    expect(html).not.toMatch(/\srole=|\sstyle=|\son\w+=/);
  });

  it('C-6 gives the lead to a Lead that knows that it is on the mesh', async () => {
    const { lead } = pageTitle.fixtures.default;
    expect(await render(pageTitle.fixtures.default)).toContain(
      `<p class="ui-lead" data-on-mesh>${lead}</p>`,
    );
    expect(await render(pageTitle.fixtures.noLead)).not.toContain('ui-lead');
  });

  it('S-2 hides the mesh from a screen reader and puts no text in it', async () => {
    const html = await render(pageTitle.fixtures.default);
    const mesh = /<div data-part="mesh" aria-hidden="true">([\s\S]*?)<\/div>/.exec(html)?.[1];
    expect(mesh).toBeDefined();
    expect(mesh?.replace(/<[^>]*>/g, '').trim()).toBe('');
  });

  it('S-2 draws the grain with the filter of its own mesh, also with 2 on a page', async () => {
    const ids = [];
    for (const html of [await render(pageTitle.fixtures.default), await render({ title: 'B' })]) {
      const id = /<filter id="([^"]+)"/.exec(html)?.[1];
      expect(html).toContain(`filter="url(#${String(id)})"`);
      ids.push(id);
    }
    expect(new Set(ids).size).toBe(2);
  });

  it('Q-10 marks a tall mesh on the root, and only when the page asks for it', async () => {
    expect(await render(pageTitle.fixtures.tallMesh)).toMatch(/^<header [^>]*data-tall-mesh/);
    for (const props of [{ title: 'Open orders' }, { title: 'Open orders', tallMesh: false }])
      expect(await render(props)).not.toContain('tall');
  });

  it('refuses an empty title', async () => {
    await expect(render({ title: ' ' })).rejects.toThrow(/title: the text is empty/);
  });
});

describe('S-1 the stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, fixture] of Object.entries(pageTitle.fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args, name).toEqual(fixture);
    }
  });
});
