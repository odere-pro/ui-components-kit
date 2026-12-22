import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { workSummary } from '@odere-pro/core';
import WorkSummary from './WorkSummary.astro';
import * as stories from './WorkSummary.stories.ts';

const fixtures = workSummary.fixtures;

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  return container.renderToString(WorkSummary, { props: { ...props } });
};

const tag = (html: string) => /<button[^>]*>/.exec(html)?.[0] ?? '';

describe('W24-6 WorkSummary renders a line of text and one open button', () => {
  it('writes the line as a div of text, not as a control', async () => {
    const html = await render(fixtures.default);
    expect(html).toMatch(/^<div class="ui-work-summary">/);
    expect(html.match(/<button/g) ?? []).toHaveLength(1);
  });

  it('writes the 4 items in the order of A-1, a space between each 2, then the button', async () => {
    const html = await render(fixtures.default);
    expect(html).toMatch(
      /<span>6 files read<\/span> <span>2 files changed<\/span> <span>3 commands<\/span> <span>1 min 20 s<\/span> <button[^>]*><svg aria-hidden="true"[^>]*>[\s\S]*<\/svg>Steps<\/button>/,
    );
  });

  it('writes a quiet button that never submits a form, closed by default', async () => {
    const button = tag(await render(fixtures.default));
    expect(button).toContain('class="ui-button"');
    expect(button).toContain('type="button"');
    expect(button).toContain('aria-expanded="false"');
    expect(button).toMatch(/data-ui-summary(="")?[\s>]/);
    expect(button).not.toContain('aria-controls');
    expect(button).not.toContain('aria-label');
  });

  it('writes aria-expanded="true" when the log is open', async () => {
    expect(tag(await render(fixtures.open))).toContain('aria-expanded="true"');
  });

  it('writes no style attribute and no inline handler', async () => {
    for (const fixture of Object.values(fixtures))
      expect(await render(fixture)).not.toMatch(/\sstyle=|\son\w+=/);
  });

  it('binds the core summary behaviour with one script', async () => {
    const html = await render(fixtures.default);
    expect(html.match(/<script/g) ?? []).toHaveLength(1);
  });

  it('refuses a text with no {count} and an empty label', async () => {
    const texts = { ...fixtures.default?.texts, filesRead: 'files read' };
    await expect(render({ ...fixtures.default, texts })).rejects.toThrow(
      /texts.filesRead: the text has no \{count\}/,
    );
    await expect(render({ ...fixtures.default, label: '' })).rejects.toThrow(
      /label: the text is empty/,
    );
  });
});

describe('W24-6 the WorkSummary stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, fixture] of Object.entries(fixtures))
      expect(named[name.charAt(0).toUpperCase() + name.slice(1)]?.args, name).toEqual(fixture);
  });
});
