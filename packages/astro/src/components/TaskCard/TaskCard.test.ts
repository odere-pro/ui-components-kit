import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { taskCard } from '@odere-pro/core';
import TaskCard from './TaskCard.astro';
import * as stories from './TaskCard.stories.ts';

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  return container.renderToString(TaskCard, { props: { ...props } });
};

const fixtures = taskCard.fixtures;
const attr = (tag: string, name: string) => new RegExp(`\\s${name}="([^"]*)"`).exec(tag)?.[1];
const tagOf = (html: string, pattern: RegExp) => pattern.exec(html)?.[0] ?? '';
const all = (html: string, pattern: RegExp) => [...html.matchAll(pattern)].map((m) => m[1]);

describe('W24-TC-1 TaskCard is an article named by its heading', () => {
  it('writes an article with aria-labelledby and an h3 with the title', async () => {
    const html = await render(fixtures.default);
    const article = tagOf(html, /<article[^>]*>/);
    const heading = tagOf(html, /<h3[^>]*>/);
    expect(article).toContain('class="ui-task-card"');
    expect(article).toContain('data-ui-task-card');
    expect(attr(article, 'aria-labelledby')).toBe(attr(heading, 'id'));
    expect(html).toMatch(/<h3[^>]*>Count only the open orders<\/h3>/);
  });

  it('makes a unique heading id for each card', async () => {
    const one = attr(tagOf(await render(fixtures.default), /<h3[^>]*>/), 'id');
    const two = attr(tagOf(await render(fixtures.default), /<h3[^>]*>/), 'id');
    expect(one).toMatch(/^ui-task-card-/);
    expect(one).not.toBe(two);
  });
});

describe('W24-TC-2 the parts come in the order of A-1 (Q-6 A)', () => {
  it('writes the header with the title and the AgentState, then the facts, then the button', async () => {
    const html = await render(fixtures.default);
    expect(html).toMatch(
      /<article[^>]*><header><h3[^>]*>[^<]*<\/h3><span class="ui-agent-state" data-state="working">[\s\S]*<\/span><\/header><dl>[\s\S]*<\/dl><button[^>]*>Open the review<\/button><\/article>/,
    );
  });

  it.each(Object.values(fixtures).map((fixture) => [fixture.state, fixture.stateLabel]))(
    'passes the state %s and its word to the AgentState',
    async (state, label) => {
      const html = await render({ ...fixtures.default, state, stateLabel: label });
      expect(html).toContain(`<span class="ui-agent-state" data-state="${state}">`);
      expect(html).toContain(`<span>${label}</span>`);
    },
  );
});

describe('W24-TC-3 the facts are a dl with a visible dt for each fact (Q-7 A)', () => {
  it('writes the age, the branch and the diff size in this order', async () => {
    const html = await render(fixtures.default);
    expect(all(html, /<dt>([^<]*)<\/dt>/g)).toEqual(['Age', 'Branch', 'Diff size']);
    expect(html).toContain('<div><dt>Age</dt><dd>4 min</dd></div>');
    expect(html).toContain('<div><dt>Branch</dt><dd>open-orders</dd></div>');
    expect(html).toContain(
      '<div><dt>Diff size</dt><dd><span><span aria-hidden="true">+</span><span class="ui-visually-hidden">Added </span>16</span> <span><span aria-hidden="true">-</span><span class="ui-visually-hidden">Removed </span>1</span></dd></div>',
    );
  });

  it('takes the dt texts from the prop texts', async () => {
    const html = await render({
      ...fixtures.default,
      texts: { age: 'Alter', branch: 'Zweig', diffSize: 'Umfang', added: 'Neu', removed: 'Weg' },
    });
    expect(all(html, /<dt>([^<]*)<\/dt>/g)).toEqual(['Alter', 'Zweig', 'Umfang']);
    expect(html).toContain('<span class="ui-visually-hidden">Neu </span>16');
    expect(html).toContain('<span class="ui-visually-hidden">Weg </span>1');
  });
});

describe('W24-TC-4 the review button is quiet, hidden until bound, and names its task', () => {
  it('writes a hidden quiet button described by the heading', async () => {
    const html = await render(fixtures.default);
    const button = tagOf(html, /<button[^>]*>/);
    const heading = tagOf(html, /<h3[^>]*>/);
    expect(button).toContain('class="ui-button"');
    expect(button).toContain('type="button"');
    expect(button).toContain('data-variant="plain"');
    expect(button).toContain('data-value="review"');
    expect(button).toMatch(/\shidden(\s|>|=)/);
    expect(button).not.toContain('data-seal');
    expect(attr(button, 'aria-describedby')).toBe(attr(heading, 'id'));
    expect(all(html, /<button([^>]*)>/g)).toHaveLength(1);
  });
});

describe('W24-TC-5 the card is no control and no live region', () => {
  it('writes no role, no aria-live, no tab stop, no style and no inline handler', async () => {
    for (const fixture of Object.values(fixtures)) {
      const html = (await render(fixture)).replace(/<script[\s\S]*?<\/script>/g, '');
      expect(html).not.toMatch(/\srole=|aria-live|tabindex|\sstyle=|\son\w+=/);
    }
  });

  it('refuses an empty text, an empty dt text and a broken count', async () => {
    await expect(render({ ...fixtures.default, title: ' ' })).rejects.toThrow(
      /TaskCard: title: the text is empty/,
    );
    await expect(
      render({ ...fixtures.default, texts: { ...fixtures.default.texts, branch: '' } }),
    ).rejects.toThrow(/texts.branch: the text is empty/);
    await expect(render({ ...fixtures.default, added: -2 })).rejects.toThrow(/added: the count/);
  });
});

describe('W24-TC-6 the stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture in its args', () => {
    const named = stories as unknown as Record<string, { args?: Record<string, unknown> }>;
    for (const [name, fixture] of Object.entries(fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args, name).toMatchObject(fixture);
    }
  });
});
