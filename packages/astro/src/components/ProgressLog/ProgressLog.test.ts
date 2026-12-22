import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { progressLog } from '@odere-pro/core';
import ProgressLog from './ProgressLog.astro';
import * as stories from './ProgressLog.stories.ts';

const fixtures = progressLog.fixtures;

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  return container.renderToString(ProgressLog, { props: { ...props } });
};

const rows = (html: string) =>
  [...html.matchAll(/<summary[^>]*>[\s\S]*?<\/summary>/g)].map((m) => m[0]);

describe('W24-5 ProgressLog renders a closed log of the steps', () => {
  it('writes an ol named by the label, with the state of the log, hidden while closed', async () => {
    const html = await render(fixtures.default);
    expect(html).toMatch(
      /^<ol class="ui-progress-log" role="list" aria-label="2 steps" data-state="working" hidden>/,
    );
  });

  it('writes no hidden attribute when the log is open', async () => {
    expect(await render(fixtures.open)).toMatch(/^<ol [^>]*data-state="working">/);
  });

  it('writes one li with one closed details for each step', async () => {
    const html = await render(fixtures.long);
    expect(html.match(/<li><details>/g)).toHaveLength(12);
    expect(html).not.toMatch(/<details open/);
  });

  it('writes the chevron, the title and the AgentState with the state word in each row', async () => {
    const [first, last] = rows(await render(fixtures.waitingForInput));
    expect(first).toMatch(
      /^<summary data-state="done"><svg aria-hidden="true"[^>]*>[\s\S]*<\/svg><span>Read the report<\/span> <span class="ui-agent-state" data-state="done">[\s\S]*<span>Done<\/span><\/span><\/summary>$/,
    );
    expect(last).toContain('<span>Ask which week to count</span>');
    expect(last).toContain('<span>Waiting for input</span>');
  });

  it('draws the ToolCallCard of a step from its call, with the words of the log', async () => {
    const html = await render(fixtures.error);
    const cards = [...html.matchAll(/<div class="ui-tool-call-card"[^>]*>/g)].map((m) => m[0]);
    expect(cards).toHaveLength(2);
    expect(cards[0]).toContain('aria-label="read_file"');
    expect(html).toContain('<dt>Input</dt><dd><pre>src/report.ts</pre></dd>');
    expect(html).toMatch(/<dt>Output<\/dt>\s*<dd>\s*<pre>42 lines<\/pre>/);
    expect(html).toContain('<pre>data/orders.csv</pre>');
  });

  it('gives each ToolCallCard the state of its own step, not the state of the log', async () => {
    const html = await render(fixtures.open);
    const steps = [...html.matchAll(/<details>[\s\S]*?<\/details>/g)].map((step) =>
      [...step[0].matchAll(/class="ui-agent-state" data-state="([^"]+)"/g)].map((m) => m[1]),
    );
    expect(steps).toEqual([
      ['done', 'done'],
      ['working', 'working'],
    ]);
  });

  it('writes no ToolCallCard for a step with no call', async () => {
    const html = await render(fixtures.default);
    expect(html.match(/class="ui-tool-call-card"/g)).toHaveLength(1);
  });

  it('is no live region, with no style attribute and no inline handler', async () => {
    for (const fixture of Object.values(fixtures))
      expect(await render(fixture)).not.toMatch(/aria-live|role="status"|\sstyle=|\son\w+=/);
  });

  it('refuses an empty label and an empty state word', async () => {
    await expect(render({ ...fixtures.default, label: '' })).rejects.toThrow(
      /label: the text is empty/,
    );
    const stateLabels = { ...fixtures.default?.stateLabels, done: ' ' };
    await expect(render({ ...fixtures.default, stateLabels })).rejects.toThrow(
      /stateLabels.done: the text is empty/,
    );
  });
});

describe('W24-5 the ProgressLog stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, fixture] of Object.entries(fixtures))
      expect(named[name.charAt(0).toUpperCase() + name.slice(1)]?.args, name).toEqual(fixture);
  });
});
