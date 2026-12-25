import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { bulletChart, charts } from '@odere-pro/ui-components-kit-core';
import BulletChart from './BulletChart.astro';
import * as stories from './BulletChart.stories.ts';

const fixtures = bulletChart.fixtures;

const render = async (props: object | undefined) => {
  const container = await AstroContainer.create();
  return container.renderToString(BulletChart, { props: { ...props } });
};

const all = (html: string, pattern: RegExp): string[] =>
  [...html.matchAll(pattern)].map((m) => m[1] ?? '');

describe('W22-B7 BulletChart renders one hidden SVG for each row', () => {
  it('writes one svg for each row, each hidden with no role', async () => {
    const html = await render(fixtures.overTarget);
    const svgs = html.match(/<svg[^>]*>/g) ?? [];
    expect(svgs).toHaveLength(2);
    for (const svg of svgs) {
      expect(svg).toContain('aria-hidden="true"');
      expect(svg).toContain('viewBox="0 0 100 34"');
      expect(svg).toContain('preserveAspectRatio="none"');
      expect(svg).not.toContain('role=');
    }
  });

  it('places the bar and the target of each row where core puts them', async () => {
    const html = await render(fixtures.overTarget);
    const layout = charts.bulletLayout(fixtures.overTarget?.rows ?? []);
    expect(layout.rows).toHaveLength(2);
    for (const row of layout.rows) {
      expect(html).toContain(
        `<rect data-part="bar" x="0" y="13" width="${row.barWidth}" height="8"`,
      );
      expect(html).toContain(`x1="${row.targetX}" x2="${row.targetX}" y1="6.5" y2="27.5"`);
    }
  });

  it('writes each part in the order label, axis, bar, target, number', async () => {
    const html = await render(fixtures.default);
    expect(all(html, /data-part="(label|axis|bar|target|number)"/g)).toEqual([
      'label',
      'axis',
      'bar',
      'target',
      'number',
    ]);
    expect(all(html, /data-part="number"[^>]*>([^<]*)</g)).toEqual(['340 KB']);
  });

  it('marks one row: a seal bar and the text after its number', async () => {
    const html = await render(fixtures.marked);
    expect(html.match(/data-marked/g)).toHaveLength(1);
    expect(all(html, /data-part="number"[^>]*>([^<]*)</g)).toEqual(['340 KB', '48 requests Watch']);
    expect(html).not.toContain('Watch</span><span');
  });

  it('writes a table with the title, a row for each row and the scale', async () => {
    const html = await render(fixtures.marked);
    expect(html).toContain('<caption>Page weight and requests against the budget</caption>');
    expect(html).toContain(
      '<tr><td></td><th scope="col">Value now</th><th scope="col">Target</th><th scope="col">Scale 0 to</th></tr>',
    );
    expect(html).toContain(
      '<tr><th scope="row">Requests</th><td>48 requests Watch</td><td>40 requests</td><td>60 requests</td></tr>',
    );
  });

  it('renders the Legend: context and target, and measured only for a marked row', async () => {
    expect(all(await render(fixtures.default), /data-key="([\w-]+)"/g)).toEqual([
      'context',
      'target',
    ]);
    expect(all(await render(fixtures.marked), /data-key="([\w-]+)"/g)).toEqual([
      'context',
      'measured',
      'target',
    ]);
  });

  it('writes no style attribute and no inline handler', async () => {
    for (const props of Object.values(fixtures)) {
      expect(await render(props)).not.toMatch(/\sstyle=|\son\w+=/);
    }
  });

  it('refuses no row, and draws no mark with no word, because colour is then the only sign', async () => {
    await expect(render({ ...fixtures.default, rows: [] })).rejects.toThrow(
      /BulletChart: rows: the chart has no row/,
    );
    const html = await render({ ...fixtures.default, marked: 0 });
    expect(html).not.toContain('data-marked');
    expect(html).not.toContain('data-key="measured"');
  });
});

describe('W22-B7 the stories come from the core fixtures', () => {
  it('has one story for each fixture, with the fixture as its args', () => {
    const named = stories as unknown as Record<string, { args?: unknown }>;
    for (const [name, props] of Object.entries(fixtures)) {
      const story = named[name.charAt(0).toUpperCase() + name.slice(1)];
      expect(story?.args, name).toEqual(props);
    }
  });
});
