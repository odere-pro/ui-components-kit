import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { barChart, charts } from '@odere-pro/core';
import BarChart from './BarChart.astro';
import * as stories from './BarChart.stories.ts';

const fixture = barChart.fixtures.default;

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  return container.renderToString(BarChart, { props: { ...props } });
};

const all = (html: string, pattern: RegExp): string[] =>
  [...html.matchAll(pattern)].map((m) => m[1] ?? '');

describe('W22-B6 BarChart renders one hidden SVG with the core layout', () => {
  it('writes one svg, hidden from a screen reader, with no role', async () => {
    const html = await render(fixture);
    expect(html.match(/<svg/g)).toHaveLength(1);
    const svg = /<svg[^>]*>/.exec(html)?.[0] ?? '';
    expect(svg).toContain('aria-hidden="true"');
    expect(svg).not.toContain('role=');
    expect(svg).toContain('viewBox="0 0 165 101.98"');
  });

  it('writes the numbers as HTML, then the svg parts in order: axis, bars, measured bar, target', async () => {
    const html = await render(fixture);
    expect(html).toMatch(/<div data-part="numbers" aria-hidden="true">/);
    expect(all(html, /data-part="(axis|bar|measured|target|number)"/g)).toEqual([
      'number',
      'number',
      'number',
      'axis',
      'bar',
      'bar',
      'measured',
      'target',
    ]);
    expect(html).not.toContain('<text');
  });

  it('places each bar and the target where core puts them', async () => {
    const html = await render(fixture);
    const layout = charts.barLayout([0.4, 1.1], 2, 1.6);
    const bar = layout.bars[0];
    expect(html).toContain(
      `<rect data-part="bar" x="${bar?.x}" y="${bar?.y}" width="${bar?.width}" height="${bar?.height}"`,
    );
    expect(html).toContain(`y1="${layout.targetY}" y2="${layout.targetY}"`);
  });

  it('writes each number in the general format with the unit', async () => {
    const html = await render(fixture);
    expect(all(html, /data-part="number"[^>]*>([^<]*)</g)).toEqual(['0.4 s', '1.1 s', '1.6 s']);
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
    expect(html).toContain('<th scope="row">Render, measured</th><td>1.6 s</td><td>2 s</td>');
  });

  it('renders the Legend with the keys context, measured and target', async () => {
    const html = await render(fixture);
    expect(all(html, /data-key="([\w-]+)"/g)).toEqual(['context', 'measured', 'target']);
    expect(html).toContain('<span>Budget of each step</span>');
    expect(html).toContain('<span>Measured</span>');
  });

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
