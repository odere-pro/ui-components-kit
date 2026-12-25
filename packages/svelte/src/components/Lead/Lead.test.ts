import { describe, expect, it } from 'vitest';
import { renderHtml } from '../../test/render-html.ts';
import { lead } from '@odere-pro/ui-components-kit-core';
import Lead from './Lead.svelte';
import * as stories from './stories/Lead.stories.ts';

const render = async (props: object | undefined) => {
  return renderHtml(Lead, { props: { ...props } });
};

describe('W21-10 Lead renders one p with its text', () => {
  it('writes the class and the text, and no style or handler', async () => {
    const html = await render(lead.fixtures.default);
    expect(html).toBe(
      '<p class="ui-lead">One sentence that tells the reader what the part shows.</p>',
    );
  });

  it('C-6 marks a Lead on the mesh, and no other Lead', async () => {
    expect(await render(lead.fixtures.onMesh)).toContain('<p class="ui-lead" data-on-mesh>');
    expect(await render({ ...lead.fixtures.onMesh, onMesh: false })).not.toContain('data-on-mesh');
  });

  it('refuses an empty text', async () => {
    await expect(render({ text: ' ' })).rejects.toThrow(/text: the text is empty/);
  });
});

describe('W21-10 the stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, fixture] of Object.entries(lead.fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args, name).toEqual(fixture);
    }
  });
});
