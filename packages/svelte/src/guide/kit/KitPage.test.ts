import { describe, expect, it } from 'vitest';
import { renderHtml } from '../../test/render-html.ts';
import KitExample from './example/KitExample.svelte';
import KitPage from './KitPage.svelte';
import KitSection from './KitSection.svelte';

const page = (sections: { id: string; title: string }[], words: string[] = ['seal']) =>
  renderHtml(KitPage, {
    props: { title: 'Colour', goal: 'Choose a colour.', words, sections },
    slots: {
      default: {
        component: KitSection,
        props: { id: 'seal', title: 'The seal' },
        slots: { default: 'Text' },
      },
    },
  });

describe('a page of the guide', () => {
  it('draws its sections and links to each one', async () => {
    const html = await page([{ id: 'seal', title: 'The seal' }]);
    expect(html).toContain('id="seal"');
    expect(html).toContain('href="#seal"');
  });

  it('stops the render when no section has the id of an entry', async () => {
    const sections = [
      { id: 'seal', title: 'The seal' },
      { id: 'edges', title: 'Edges' },
    ];
    await expect(page(sections)).rejects.toThrow('Colour: no KitSection has the id edges');
  });

  it('stops the render when it names no word', async () => {
    await expect(page([], [])).rejects.toThrow('Colour: "words" names no word of the page');
  });

  it('draws the example page', async () => {
    expect(await renderHtml(KitExample)).toContain('Guide kit');
  });
});
