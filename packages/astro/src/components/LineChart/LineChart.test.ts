import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { lineChart } from '@odere-pro/ui-components-kit-core';
import LineChart from './LineChart.astro';
import * as stories from './LineChart.stories.ts';

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  return container.renderToString(LineChart, { props: { ...props } });
};

const all = (html: string, pattern: RegExp): string[] =>
  [...html.matchAll(pattern)].map((match) => match[1] ?? '');

const fixtures = lineChart.fixtures;

describe('K-9 LineChart draws one value over time', () => {
  it('draws one line, one dot at its end and one guide for each guide number', async () => {
    const html = await render(fixtures.default);
    const path = all(html, /<path data-part="line" d="([^"]*)"/g);
    expect(path).toHaveLength(1);
    expect(path[0]?.split('L')).toHaveLength(7);
    const end = path[0]?.split('L').at(-1)?.split(' ') ?? [];
    expect(html).toContain(`<circle data-part="dot" cx="${end[0]}%" cy="${end[1]}%"`);
    expect(html.match(/data-part="dot"/g)).toHaveLength(1);
    expect(all(html, /<span data-part="guide-number">([^<]*)</g)).toEqual(['10', '20', '30', '40']);
    expect(html.match(/<line data-part="guide"/g)).toHaveLength(4);
  });

  it('names the current value with its number and its word', async () => {
    expect(all(await render(fixtures.default), /data-part="number">([^<]*)</g)).toEqual([
      '34 today',
    ]);
  });

  it('puts the number under the dot when the line falls', async () => {
    expect(await render(fixtures.down)).toMatch(/data-part="number-place" data-below/);
    expect(await render(fixtures.default)).not.toContain('data-below');
  });

  it('writes the first and the last time under the plot', async () => {
    expect(await render(fixtures.default)).toContain(
      '<div data-part="ends" aria-hidden="true"><span>8 December</span><span>14 December</span></div>',
    );
  });

  it('gives a screen reader each point in a table, and hides the drawing', async () => {
    const html = await render(fixtures.twoPoints);
    expect(html).toContain(
      '<table><caption>Open orders</caption><thead><tr><th scope="col">Day</th><th scope="col">Orders</th></tr></thead><tbody><tr><th scope="row">Monday</th><td>12 orders</td></tr><tr><th scope="row">Tuesday, now</th><td>9 orders</td></tr></tbody></table>',
    );
    const seen = html.split('<div data-part="data">')[0] ?? '';
    expect(seen).toMatch(/<p class="ui-kicker" data-part="title" aria-hidden="true">/);
    expect(seen).toMatch(/<div data-part="plot" aria-hidden="true">/);
  });

  it('draws values under 0 and equal values', async () => {
    const points = [-12, -30, -5].map((value, i) => ({ label: `Day ${i + 1}`, value }));
    const html = await render({ ...fixtures.default, points });
    expect(html).toContain('<td>-30 ms</td>');
    expect(html).toContain('-5 today');
    expect(html).not.toContain('NaN');
    expect(all(await render(fixtures.sameValues), /d="([^"]*)"/g)[0]).toMatch(
      /^M0 55\.5(L[\d.]+ 55\.5){6}$/,
    );
  });

  it('refuses no point, 1 point and a missing value', async () => {
    const [first] = fixtures.default.points;
    for (const points of [[], [first]])
      await expect(render({ ...fixtures.default, points })).rejects.toThrow(
        'LineChart: points: the line needs 2 points or more',
      );
    await expect(
      render({ ...fixtures.default, points: [first, { label: 'Monday' }] }),
    ).rejects.toThrow('LineChart: points[1].value: undefined is not a finite number');
  });

  it('writes no style attribute and no inline handler', async () => {
    for (const fixture of Object.values(fixtures))
      expect(await render(fixture)).not.toMatch(/\sstyle=|\son\w+=/);
  });
});

describe('the LineChart stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, fixture] of Object.entries(fixtures))
      expect(named[name.charAt(0).toUpperCase() + name.slice(1)]?.args, name).toEqual(fixture);
  });
});
