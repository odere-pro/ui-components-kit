import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { errorSummary } from '@odere-pro/ui-components-kit-core';
import { errorCircle16 } from '@odere-pro/ui-components-kit-icons';
import ErrorSummary from './ErrorSummary.astro';
import * as stories from './ErrorSummary.stories.ts';

const { fixtures } = errorSummary;

const render = async (props: object) => {
  const container = await AstroContainer.create();
  return container.renderToString(ErrorSummary, { props: { ...props } });
};

const rootOf = (html: string) => /<div[^>]*>/.exec(html)?.[0] ?? '';

describe('K-5 the ErrorSummary lists the errors of a form', () => {
  it('is a group with the title as its name, and a script can give it the focus', async () => {
    const html = await render(fixtures.default);
    const title = /<span id="([^"]+)">Error: 2 fields need a change<\/span>/.exec(html)?.[1];
    expect(html).toContain(`${errorCircle16}<span id="${title}">`);
    expect(rootOf(html)).toContain(`aria-labelledby="${title}"`);
    expect(rootOf(html)).toContain('role="group"');
    expect(rootOf(html)).toContain('tabindex="-1"');
    expect(rootOf(html)).not.toMatch(/\shidden|aria-live/);
  });

  it('writes 1 link for each error, with the name of the field and the full text', async () => {
    const html = await render(fixtures.default);
    expect(html).toMatch(/<ul data-part="list" role="list">/);
    expect(html.match(/<li>/g)).toHaveLength(2);
    expect(html).toMatch(/<a[^>]*href="#store"[^>]*>\s*Name: Give the store a name\./);
    expect(html).toMatch(/<a[^>]*href="#address"[^>]*>\s*Web address: Write the full address/);
  });

  it('is hidden with 0 errors, and keeps its place for a script', async () => {
    const html = await render({ ...fixtures.none });
    expect(rootOf(html)).toMatch(/\shidden/);
    expect(html).toContain('data-part="list"');
    expect(html).not.toContain('<a');
  });

  it('refuses an empty title and an error with no text', async () => {
    await expect(render({ label: ' ', errors: [] })).rejects.toThrow(
      'ErrorSummary: label: the text is empty',
    );
    await expect(render({ label: 'Error', errors: [{ name: 'a', text: '' }] })).rejects.toThrow(
      'ErrorSummary: errors',
    );
  });

  it('writes no style attribute and no inline handler', async () => {
    for (const fixture of Object.values(fixtures))
      expect(await render(fixture)).not.toMatch(/\sstyle=|\son\w+=/);
  });
});

describe('the ErrorSummary stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, fixture] of Object.entries(fixtures))
      expect(named[name.charAt(0).toUpperCase() + name.slice(1)]?.args, name).toEqual(fixture);
  });
});
