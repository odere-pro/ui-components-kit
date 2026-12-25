import { describe, expect, it } from 'vitest';
import { renderHtml, renderOnOnePage } from '../../test/render-html.ts';
import { reviewPanel } from '@odere-pro/ui-components-kit-core';
import ReviewPanel from './ReviewPanel.svelte';
import * as stories from './ReviewPanel.stories.ts';

const changes = '<div class="ui-inline-diff" data-ui-inline-diff>InlineDiff A</div>';

const render = async (props: object | undefined, slot = changes) => {
  return renderHtml(ReviewPanel, { props: { ...props }, slots: { changes: slot } });
};

const fixtures = reviewPanel.fixtures;
const attr = (tag: string, name: string) => new RegExp(`\\s${name}="([^"]*)"`).exec(tag)?.[1];
const tagOf = (html: string, pattern: RegExp) => pattern.exec(html)?.[0] ?? '';
const files = /(?<=<li>)<button[^>]*>/g;
const all = (html: string, pattern: RegExp) => [...html.matchAll(pattern)].map((m) => m[0]);

describe('W24-RP-1 ReviewPanel is a section named by its heading', () => {
  it('writes a section with aria-labelledby and an h3 with the task', async () => {
    const html = await render(fixtures.default);
    const section = tagOf(html, /<section[^>]*>/);
    const heading = tagOf(html, /<h3[^>]*>/);
    expect(section).toContain('class="ui-review-panel"');
    expect(section).toContain('data-ui-review-panel');
    expect(attr(section, 'data-ui-closed-label')).toBe('Committed');
    expect(attr(section, 'aria-labelledby')).toBe(attr(heading, 'id'));
    expect(heading).toContain('tabindex="-1"');
    expect(html).toMatch(/<h3[^>]*>Count only the open orders<\/h3>/);
  });

  it('makes a unique id for the heading', async () => {
    const part = { props: { ...fixtures.default } };
    const pages = await renderOnOnePage(ReviewPanel, [part, part]);
    const [first, second] = pages.map((html) => attr(tagOf(html, /<h3[^>]*>/), 'id'));
    expect(first).toMatch(/^ui-review-panel-/);
    expect(first).not.toBe(second);
  });

  it('opens no dialog and writes no style attribute or inline handler', async () => {
    for (const fixture of Object.values(fixtures)) {
      const html = await render(fixture);
      expect(html).not.toContain('<dialog');
      expect(html).not.toMatch(/\sstyle=|\son\w+=/);
    }
  });
});

describe('W24-RP-2 each file is a quiet button, hidden until the behaviour binds (RP-Q6 B)', () => {
  it('writes one li for each file with a hidden button and a text', async () => {
    const html = await render(fixtures.default);
    expect(html).toContain('<ul role="list">');
    expect(all(html, /<li>/g)).toHaveLength(2);
    const buttons = all(html, files);
    expect(buttons.map((tag) => attr(tag, 'data-value'))).toEqual([
      'src/report.ts',
      'src/report.test.ts',
    ]);
    for (const tag of buttons) {
      expect(tag).toContain('class="ui-button"');
      expect(tag).toContain('type="button"');
      expect(tag).toMatch(/\shidden[\s>]/);
      expect(tag).not.toContain('data-seal');
    }
    expect(html).toContain(
      '<code>src/report.ts</code> <span><span aria-hidden="true">+</span><span class="ui-visually-hidden">Added </span>4</span> <span><span aria-hidden="true">-</span><span class="ui-visually-hidden">Removed </span>1</span>',
    );
    expect(all(html, /<span data-ui-file-text>/g)).toHaveLength(2);
  });

  it('gives a file button the same words as the text of its file, for each reader', async () => {
    const html = await render(fixtures.default);
    const spoken = (text: string) =>
      text
        .replace(/<span aria-hidden="true">[^<]*<\/span>/g, '')
        .replace(/<[^>]+>/g, '')
        .trim();
    const words = ['src/report.ts Added 4 Removed 1', 'src/report.test.ts Added 12 Removed 0'];
    expect(all(html, /(?<=<li>)<button[\s\S]*?<\/button>/g).map(spoken)).toEqual(words);
    expect(all(html, /<span data-ui-file-text>[\s\S]*?(?=<\/li>)/g).map(spoken)).toEqual(words);
  });

  it('marks the first file as current, or the file of currentFile', async () => {
    const first = all(await render(fixtures.default), files);
    expect(first.map((tag) => attr(tag, 'aria-current'))).toEqual(['true', undefined]);
    const second = all(
      await render({ ...fixtures.default, currentFile: 'src/report.test.ts' }),
      files,
    );
    expect(second.map((tag) => attr(tag, 'aria-current'))).toEqual([undefined, 'true']);
  });
});

describe('W24-RP-3 an open review shows the changes, a quiet commit button and an empty status', () => {
  it('writes the slot changes after the files, then the commit button', async () => {
    const html = await render(fixtures.default);
    expect(html).toContain(`<div data-ui-changes>${changes}</div>`);
    expect(html.indexOf('</ul>')).toBeLessThan(html.indexOf('data-ui-changes'));
    const commit = tagOf(html, /<button[^>]*data-value="commit"[^>]*>/);
    expect(commit).toContain('class="ui-button"');
    expect(commit).not.toContain('data-seal');
    expect(html).toMatch(/<div data-ui-actions hidden>/);
    expect(html).toMatch(
      /data-value="commit"[^>]*><span data-part="label">Commit<\/span><\/button>/,
    );
    expect(html).toContain('<p role="status" data-ui-status></p>');
    expect(html.match(/data-seal/g)).toBeNull();
  });
});

describe('W24-RP-4 a closed review shows the closed text and no changes or buttons', () => {
  it('renders no slot, no button and fills the status', async () => {
    const html = await render(fixtures.closed);
    expect(tagOf(html, /<section[^>]*>/)).toMatch(/\sdata-closed[\s>=]/);
    expect(html).not.toContain('InlineDiff A');
    expect(html).not.toContain('<button');
    expect(html).toContain('<p role="status" data-ui-status>Committed</p>');
    expect(html).toContain('<span data-ui-file-text><code>src/report.ts</code>');
  });
});

describe('W24-RP-5 ReviewPanel refuses props that it cannot show', () => {
  it.each(['task', 'commitLabel', 'closedLabel'])('refuses an empty %s', async (key) => {
    await expect(render({ ...fixtures.default, [key]: ' ' })).rejects.toThrow(
      new RegExp(`ReviewPanel: ${key}: the text is empty`),
    );
  });
});

describe('W24-RP-6 the stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture in its args', () => {
    const named = stories as unknown as Record<string, { args?: Record<string, unknown> }>;
    for (const [name, fixture] of Object.entries(fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args, name).toMatchObject(fixture);
    }
  });
});
