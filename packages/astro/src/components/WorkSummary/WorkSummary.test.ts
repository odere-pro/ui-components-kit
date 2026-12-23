import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { workSummary } from '@odere-pro/core';
import { chevronRight16 } from '@odere-pro/icons';
import WorkSummary from './WorkSummary.astro';
import * as stories from './WorkSummary.stories.ts';

const fixtures = workSummary.fixtures;

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  return container.renderToString(WorkSummary, { props: { ...props } });
};

const tag = (html: string) => /<button[^>]*>/.exec(html)?.[0] ?? '';

describe('W24-6 WorkSummary renders one line that is the control', () => {
  it('writes the whole line as one button that never submits a form, closed by default', async () => {
    const html = await render(fixtures.default);
    expect(html).toMatch(/^<button class="ui-work-summary"/);
    expect(html.match(/<button/g) ?? []).toHaveLength(1);
    const button = tag(html);
    expect(button).toContain('type="button"');
    expect(button).toContain('aria-expanded="false"');
    expect(button).toMatch(/data-ui-summary(="")?[\s>]/);
    expect(button).not.toContain('aria-controls');
    expect(button).not.toContain('aria-label');
  });

  it('writes the chevron, the run time first, a middle dot between the counts, then the label', async () => {
    const dot = ' <span aria-hidden="true">·</span> ';
    const line = ['1 min 20 s', '6 files read', '2 files changed', '3 commands'].join(dot);
    const html = await render(fixtures.default);
    expect(html).toContain(
      `${chevronRight16}<span>${line}</span> <span class="ui-visually-hidden">Steps</span></button>`,
    );
  });

  it('writes no hidden text when the label is not set', async () => {
    expect(await render(fixtures.empty)).not.toContain('ui-visually-hidden');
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
