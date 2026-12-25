import { describe, expect, it } from 'vitest';
import { renderHtml, renderOnOnePage } from '../../test/render-html.ts';
import { inlineDiff } from '@odere-pro/ui-components-kit-core';
import { checkmark16, dismiss16 } from '@odere-pro/ui-components-kit-icons';
import InlineDiff from './InlineDiff.svelte';
import * as stories from './InlineDiff.stories.ts';

const render = async (props: object | undefined) => {
  return renderHtml(InlineDiff, { props: { ...props } });
};

const fixtures = inlineDiff.fixtures;
const all = (html: string, pattern: RegExp) => [...html.matchAll(pattern)].map((m) => m[0]);
const idOf = (tag: string, name: string) => new RegExp(`\\s${name}="([^"]+)"`).exec(tag)?.[1];

const tagOf = (html: string, pattern: RegExp) => pattern.exec(html)?.[0] ?? '';

describe('W24-ID-1 InlineDiff renders the lines of each hunk', () => {
  it('writes the file name in a code element and one ol for each hunk', async () => {
    const html = await render(fixtures.long);
    expect(html).toMatch(/<p><code>src\/reports\/weekly\/[^<]+\.ts<\/code><\/p>/);
    expect(all(html, /<div data-ui-hunk[^>]*>/g)).toHaveLength(6);
    expect(all(html, /<ol id="[^"]+" role="list">/g)).toHaveLength(6);
  });

  it('writes a hidden sign, a word for a screen reader and the code of each line (ID-Q8 A)', async () => {
    const html = await render(fixtures.default);
    expect(html).toContain(
      '<li data-change="removed"><span aria-hidden="true">- </span><span class="ui-visually-hidden">Removed</span><code>  return orders.length;</code></li>',
    );
    expect(html).toContain(
      '<li data-change="added"><span aria-hidden="true">+ </span><span class="ui-visually-hidden">Added</span><code>  return orders.filter(isOpen).length;</code></li>',
    );
    expect(html.indexOf('data-change="removed"')).toBeLessThan(html.indexOf('data-change="added"'));
  });

  it('gives a hunk no ARIA role and each ol a unique id', async () => {
    const html = await render(fixtures.long);
    expect(all(html, /<div data-ui-hunk[^>]*>/g).join('')).not.toContain('role=');
    const ids = all(html, /<ol id="[^"]+" role="list">/g).map((tag) => idOf(tag, 'id'));
    expect(new Set(ids).size).toBe(6);
    const part = { props: { ...fixtures.long } };
    const pages = await renderOnOnePage(InlineDiff, [part, part]);
    const first = (text: string) => idOf(/<ol id="[^"]+" role="list">/.exec(text)?.[0] ?? '', 'id');
    const [one, two] = pages.map(first);
    expect(one).toMatch(/^ui-inline-diff-/);
    expect(one).not.toBe(two);
  });
});

describe('M-5 InlineDiff takes a hunk header as the id of a hunk', () => {
  it('points each button at the lines and the word, and keeps the id for the events', async () => {
    const hunks = [
      { ...fixtures.decided?.hunks[0], id: '@@ -1,4 +1,6 @@' },
      { ...fixtures.default.hunks[0], id: '@@ -9,2 +11,3 @@ total' },
    ];
    const html = await render({ ...fixtures.default, hunks });
    const ids = all(html, /<[^>]+\sid="[^"]*"[^>]*>/g).map((tag) => idOf(tag, 'id') ?? '');
    expect(new Set(ids).size).toBe(4);
    for (const id of ids) expect(id).toMatch(/^[\w-]+$/);
    const refs = all(html, /aria-describedby="[^"]*"/g).flatMap((ref) =>
      ref.replace(/^[^"]*"|"$/g, '').split(' '),
    );
    expect(refs).toHaveLength(8);
    expect(ids).toEqual(expect.arrayContaining(refs));
    expect(html).toContain('data-id="@@ -1,4 +1,6 @@"');
  });
});

describe('W24-ID-2 InlineDiff renders the buttons of each hunk', () => {
  it('writes quiet native buttons that point to the lines of their hunk', async () => {
    const html = await render(fixtures.default);
    const list = idOf(/<ol id="[^"]+" role="list">/.exec(html)?.[0] ?? '', 'id');
    for (const action of ['accept', 'reject']) {
      const tag = new RegExp(`<button[^>]*data-value="${action}"[^>]*>`).exec(html)?.[0] ?? '';
      expect(tag).toContain('class="ui-button"');
      expect(tag).toContain('type="button"');
      expect(tag).toContain('data-variant="plain"');
      expect(tag).not.toContain('data-seal');
      expect(idOf(tag, 'aria-describedby')).toBe(list);
    }
    expect(html).toContain(`>${checkmark16}<span data-part="label">Accept</span></button>`);
    expect(html).toContain(`>${dismiss16}<span data-part="label">Reject</span></button>`);
    expect(html).toContain(`>${checkmark16}<span data-part="label">Accept all</span></button>`);
  });

  it('writes Undo after the word of the decision, described by the word and the lines', async () => {
    const html = await render(fixtures.decided);
    const undo = all(html, /<button[^>]*data-value="undo"[^>]*>/g);
    expect(undo).toHaveLength(2);
    const words = all(html, /<span data-ui-word id="[^"]+">[^<]*<\/span>/g);
    expect(words.map((w) => w.replace(/<[^>]+>/g, ''))).toEqual(['Accepted', 'Rejected']);
    const lists = all(html, /<ol id="[^"]+" role="list">/g).map((tag) => idOf(tag, 'id'));
    expect(idOf(undo[0] ?? '', 'aria-describedby')).toBe(
      `${idOf(words[0] ?? '', 'id')} ${lists[0]}`,
    );
  });

  it('shows the word of a decision outside the row that waits for the behaviour', async () => {
    const html = await render(fixtures.decided);
    for (const hunk of html.split('<div data-ui-hunk').slice(1)) {
      expect(hunk.indexOf('data-ui-word')).toBeLessThan(hunk.indexOf('data-ui-actions hidden'));
      expect(/<span data-ui-word[^>]*>/.exec(hunk)?.[0]).not.toMatch(/\shidden/);
    }
  });

  it('shows the pending group or the decided group of a hunk, never both (ID-Q7 A)', async () => {
    const pending = await render(fixtures.default);
    expect(pending).toMatch(/<div data-ui-pending>/);
    expect(pending).toMatch(/<div data-ui-decided hidden>/);
    const decided = await render(fixtures.decided);
    expect(all(decided, /<div data-ui-pending hidden>/g)).toHaveLength(2);
    expect(all(decided, /<div data-ui-decided>/g)).toHaveLength(2);
    expect(all(decided, /<div data-ui-decided hidden>/g)).toHaveLength(0);
    expect(all(decided, /data-decision="(accepted|rejected)"/g)).toHaveLength(2);
  });

  it('hides each action row until the behaviour binds', async () => {
    const html = await render(fixtures.default);
    const rows = all(html, /<div data-ui-actions[^>]*>/g);
    expect(rows).toHaveLength(2);
    expect(rows.every((row) => / hidden[\s>]/.test(row))).toBe(true);
  });
});

describe('W24-ID-3 InlineDiff has one seal button and one status region', () => {
  it('writes one seal button "Accept all", disabled only when each hunk has a decision', async () => {
    const open = await render(fixtures.default);
    const seal = all(open, /<button[^>]*data-seal[^>]*>/g);
    expect(seal).toHaveLength(1);
    expect(seal[0]).toContain('data-value="acceptAll"');
    expect(seal[0]).not.toMatch(/\sdisabled/);
    const done = await render(fixtures.decided);
    expect(/<button[^>]*data-seal[^>]*>/.exec(done)?.[0]).toMatch(/\sdisabled/);
  });

  it('writes an empty status region and the 4 words on the root', async () => {
    const html = await render(fixtures.default);
    expect(html).toMatch(/<p class="ui-visually-hidden" role="status" data-ui-status><\/p>/);
    const root = /<div class="ui-inline-diff"[^>]*>/.exec(html)?.[0] ?? '';
    expect(root).toContain('data-ui-inline-diff');
    expect(root).toContain('data-accepted="Accepted"');
    expect(root).toContain('data-rejected="Rejected"');
    expect(root).toContain('data-all-accepted="All changes accepted"');
    expect(root).toContain('data-undone="Undone"');
  });

  it('writes no style attribute and no inline handler', async () => {
    for (const fixture of Object.values(fixtures)) {
      expect(await render(fixture)).not.toMatch(/\sstyle=|\son\w+=/);
    }
  });

  it('refuses props that it cannot show', async () => {
    await expect(render({ ...fixtures.default, hunks: [] })).rejects.toThrow(
      /InlineDiff: hunks: the list is empty/,
    );
  });
});

describe('ID-LINE the buttons of a part sit in a line above its lines (A-5)', () => {
  it('writes the file name 1 time, in the line of the first part', async () => {
    const html = await render(fixtures.long);
    const parts = html.split('<div data-ui-hunk').slice(1);
    expect(parts.map((part) => part.includes('<p><code>'))).toEqual([
      true,
      ...Array.from({ length: 5 }, () => false),
    ]);
    for (const part of parts) {
      expect(part.indexOf('data-value="accept"')).toBeGreaterThan(0);
      expect(part.indexOf('data-value="accept"')).toBeLessThan(part.indexOf('<ol'));
    }
  });

  it('writes the count of the reviewed parts before Accept all, outside a live region', async () => {
    const counts = await Promise.all(
      Object.values(fixtures).map(
        async (fixture) => /<span data-ui-count>([^<]*)<\/span>/.exec(await render(fixture))?.[1],
      ),
    );
    expect(counts).toEqual([
      '0 of 1 parts reviewed',
      '2 of 2 parts reviewed',
      '2 of 3 parts reviewed',
      '0 of 6 parts reviewed',
      '0 of 2 parts reviewed',
    ]);
    const html = await render(fixtures.reviewedBefore);
    expect(html.indexOf('data-ui-count>')).toBeLessThan(html.indexOf('data-value="acceptAll"'));
    const root = /<div class="ui-inline-diff"[^>]*>/.exec(html)?.[0] ?? '';
    expect(root).toContain('data-count="{reviewed} of {total} parts reviewed"');
    expect(root).toContain('data-reviewed-before="2"');
  });

  it('writes no count when the page gives no text for it', async () => {
    const texts = { ...fixtures.default.texts };
    delete texts.count;
    const html = await render({ ...fixtures.default, texts });
    expect(html).not.toMatch(/data-ui-count|data-ui-foot|data-count|data-reviewed-before/);
    expect(html).toContain('data-value="acceptAll"');
  });
});

describe('W24-ID-4 the stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, fixture] of Object.entries(fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args, name).toEqual(fixture);
    }
  });
});

describe('A-6 InlineDiff shows the colour next to its value', () => {
  const drawn = (text: string) => {
    const lines = [{ change: 'added', text }];
    return render({ ...fixtures.default, hunks: [{ id: 'h1', lines }] });
  };
  const codeOf = (html: string) => tagOf(html, /<li[^>]*>[\s\S]*<\/li>/);

  it('puts a hidden swatch before the value and keeps the text', async () => {
    const html = codeOf(await drawn('--seal: #BD4D00;'));
    expect(html).toMatch(
      /<code>--seal: <span data-ui-colour><svg data-ui-swatch[^>]* aria-hidden="true"[^>]*>\s*<rect[^>]* fill="#bd4d00"[^>]*>(<\/rect>)?\s*<\/svg>#BD4D00<\/span>;<\/code>/,
    );
  });

  it('keeps only the start of a function with its swatch, so a long value can wrap', async () => {
    const html = codeOf(await drawn('a: rgb(1 2 3);'));
    expect(html).toContain('</svg>rgb(</span>1 2 3);</code>');
  });

  it('shows the ground of a transparent colour only', async () => {
    expect(codeOf(await drawn('rgb(1 2 3 / 50%)'))).toContain('<path');
    expect(codeOf(await drawn('rgb(1 2 3)'))).not.toContain('<path');
  });

  it('draws no swatch in a line with no colour', async () => {
    expect(await drawn('Fixes #123')).not.toContain('data-ui-swatch');
  });

  it.each([
    'color: #fff"><script>alert(1)</script>',
    'color: #fff" onload="alert(1)',
    'rgb(1 2 3 / 0.5" style="x)',
    'rgb(1 2 3);background:url(//evil.example)',
  ])('lets no text of the line reach an attribute: %s', async (text) => {
    const html = codeOf(await drawn(text));
    for (const [tag] of html.matchAll(/<[^>]+>/g)) {
      expect(tag).toMatch(
        /^<(\/?(li|code|span|svg|path|rect)|(li|span|svg|path|rect)( (data-change|data-ui-colour|data-ui-swatch|class|aria-hidden|focusable|viewBox|width|height|d|fill)(="[\w .#%/()-]*")?)+ ?\/?)>$/,
      );
    }
    const plain = html.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, '');
    expect(plain).not.toContain('<');
    expect(plain).toContain(text.includes('alert') ? 'alert(1)' : '');
  });
});
