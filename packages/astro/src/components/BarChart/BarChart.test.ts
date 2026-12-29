import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { barChart, charts } from '@odere-pro/ui-components-kit-core';
import BarChart from './BarChart.astro';
import * as stories from './BarChart.stories.ts';

const { default: fixture, marked } = barChart.fixtures;

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  return container.renderToString(BarChart, { props: { ...props } });
};

const all = (html: string, pattern: RegExp): string[] =>
  [...html.matchAll(pattern)].map((m) => m[1] ?? '');

const numbers = (html: string): string[] => all(html, /data-part="number"[^>]*>([^<]*)</g);

const manyBars = (count: number) => ({
  title: 'Orders',
  steps: Array.from({ length: count }, (_, i) => ({ label: String(i + 1), value: i + 1 })),
  texts: { budget: 'Orders of the day' },
});

describe('K-9 BarChart draws the budget chart', () => {
  it('writes one step for each bar, with the bar as an svg in percent of the plot', async () => {
    const html = await render(fixture);
    const { heights } = charts.barLayout([0.4, 1.1, 1.6], 2, 2);
    expect(html).toMatch(/<div data-part="plot" aria-hidden="true">/);
    expect(html.match(/<div data-part="step">/g)).toHaveLength(3);
    expect(all(html, /<svg data-part="bar"[^>]* height="(\d+%)"/g)).toEqual(
      heights.map((height) => `${height}%`),
    );
    expect(html).not.toMatch(/role="img"|<text/);
  });

  it('Q-14 gives each bar its number before the bar, and the unit to the marked bar only', async () => {
    const html = await render(fixture);
    expect(html.match(/data-marked/g)).toHaveLength(1);
    expect(html).toMatch(/<span data-part="number">1.6 s<\/span><svg data-part="bar" data-marked/);
    expect(numbers(html)).toEqual(['0.4', '1.1', '1.6 s']);
  });

  it('Q-15 ends the label of the key target with the target, and keeps the header', async () => {
    const html = await render(fixture);
    expect(html).toContain('<span>Target 2 s</span>');
    expect(html).toContain('<th scope="col">Target</th>');
  });

  it('places the target on the scale of the bars', async () => {
    const html = await render(fixture);
    expect(html).toMatch(/<line data-part="target" x1="0" x2="100%" y1="22%" y2="22%"/);
  });

  it('writes the labels as HTML, then the label of the measured bar', async () => {
    const html = await render(fixture);
    expect(html).toMatch(/<div data-part="labels" aria-hidden="true">/);
    expect(all(html, /<span data-part="label">([^<]*)</g)).toEqual([
      'Fetch',
      'Render',
      'Render, measured',
    ]);
  });

  it('writes a table with the title as caption and a row for each step and the measured bar', async () => {
    const html = await render(fixture);
    expect(html).toContain('<caption>Load time of each step against the target</caption>');
    expect(html).toContain(
      '<tr><td></td><th scope="col">Budget of each step</th><th scope="col">Target</th></tr>',
    );
    expect(all(html, /<th scope="row">([^<]*)</g)).toEqual(['Fetch', 'Render', 'Render, measured']);
    expect(html).toContain('<th scope="row">Fetch</th><td>0.4 s</td><td>2 s</td>');
    expect(html).toContain('<th scope="row">Render, measured</th><td>1.6 s</td><td>2 s</td>');
  });

  it('renders the Legend with the keys context, measured and target', async () => {
    const html = await render(fixture);
    expect(all(html, /data-key="([\w-]+)"/g)).toEqual(['context', 'measured', 'target']);
    expect(html).toContain('<span>Budget of each step</span>');
    expect(html).toContain('<span>Measured</span>');
  });

  it('draws a budget chart with no target: no line, no Legend and no target column', async () => {
    const { target, ...rest } = fixture;
    const html = await render(rest);
    expect(target).toBe(2);
    expect(html).not.toMatch(/data-part="target"|ui-legend|2 s/);
    expect(html).toContain('<tr><td></td><th scope="col">Budget of each step</th></tr>');
  });
});

describe('K-9 BarChart draws a chart of values with any one marked bar', () => {
  it('Q-14 marks the step and gives its text to this number only', async () => {
    const html = await render(marked);
    expect(html.match(/<div data-part="step">/g)).toHaveLength(7);
    expect(all(html, /<svg data-part="bar"( data-marked)?/g)[4]).toBe(' data-marked');
    expect(html.match(/data-marked/g)).toHaveLength(1);
    expect(numbers(html)).toEqual(['42', '38', '51', '47', '64 peak', '22', '18']);
  });

  it('has no target and no Legend, and the table keeps each number', async () => {
    const html = await render(marked);
    expect(html).not.toMatch(/data-part="target"|ui-legend/);
    expect(all(html, /<td>([^<]+)</g)).toEqual(['42', '38', '51', '47', '64 peak', '22', '18']);
  });

  it('Q-17 gives each of 12 bars a number, and with 13 bars only the marked bar', async () => {
    expect(numbers(await render(manyBars(12)))).toHaveLength(12);
    const many = await render({ ...manyBars(13), unit: 's' });
    expect(numbers(many)).toEqual(['13 s']);
    expect(all(many, /<td>([^<]+)</g)).toEqual(Array.from({ length: 13 }, (_, i) => `${i + 1} s`));
  });

  it('K-9 lifts the number of each bar that the target is just above', async () => {
    const html = await render({
      title: 'Orders',
      steps: [81, 80, 100].map((value, i) => ({ label: String(i), value })),
      target: 100,
      texts: { budget: 'Orders', target: 'Limit' },
    });
    expect(all(html, /<\/span><svg width="100%" height="(\d+%)"/g)).toEqual(['15%']);
    expect(html).toMatch(/>81<\/span><svg width="100%" height="15%"/);
  });

  it('shows the target and the Legend as an option, and lifts the number over the line', async () => {
    const html = await render({
      ...marked,
      target: 66,
      unit: 'runs',
      texts: { ...marked?.texts, target: 'Limit', measuredKey: 'Friday, the peak' },
    });
    expect(all(html, /data-key="([\w-]+)"/g)).toEqual(['context', 'measured', 'target']);
    expect(html).toMatch(
      /64 runs peak<\/span><svg width="100%" height="2%"[^>]*><\/svg><svg data-part="bar" data-marked/,
    );
    expect(html).toContain('<th scope="row">Fri</th><td>64 runs peak</td><td>66 runs</td>');
  });
});

describe('W22-B6 BarChart is safe to build', () => {
  it('writes no style attribute and no inline handler', async () => {
    for (const props of Object.values(barChart.fixtures)) {
      expect(await render(props)).not.toMatch(/\sstyle=|\son\w+=/);
    }
  });

  it('refuses no step and a negative value', async () => {
    await expect(render({ ...fixture, steps: [] })).rejects.toThrow(
      /BarChart: steps: the chart has no step/,
    );
    await expect(render({ ...fixture, measured: -1 })).rejects.toThrow(
      /measured: the value is negative/,
    );
  });
});

describe('W22-B6 the stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, props] of Object.entries(barChart.fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args, name).toEqual(props);
    }
  });
});
