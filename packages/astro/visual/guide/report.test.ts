import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { inSection, type DrawnBy } from '../../src/guide/specimens/specimen.ts';
import { measures, reportOf } from './report.ts';

let out: string;

const specimen = (id: string, drawnBy: DrawnBy = 'component') =>
  inSection('demo', [{ id, drawnBy, part: 'Button', guide: '#demo' }]);
const measured = (id: string, pixels: number, only = measures) => {
  for (const measure of only) {
    mkdirSync(join(out, measure), { recursive: true });
    const sizes = { guide: [8, 9], story: [8, 7] };
    writeFileSync(
      join(out, measure, `${id}.json`),
      JSON.stringify({ pixels, strongest: pixels > 0 ? 12 : 0, ...sizes }),
    );
  }
};

beforeEach(() => {
  out = mkdtempSync(join(tmpdir(), 'guide-'));
});

afterEach(() => rmSync(out, { recursive: true, force: true }));

describe('the report of the comparison', () => {
  it('GR-1 is the same only when each specimen has 0 different pixels', () => {
    measured('a', 0);
    measured('b', 0);
    expect(reportOf(out, [...specimen('a'), ...specimen('b')]).same).toBe(true);
    measured('b', 1);
    expect(reportOf(out, [...specimen('a'), ...specimen('b')]).same).toBe(false);
  });

  it('GR-2 a specimen that was not measured is not the same', () => {
    measured('a', 0, ['shipped']);
    const report = reportOf(out, specimen('a'));
    expect(report.same).toBe(false);
    expect(report.lines[1]).toContain('1 not measured');
    expect(report.markdown).toContain('| a | component | Button | not measured |');
  });

  it('GR-3 an empty list is not the same', () => {
    expect(reportOf(out, []).same).toBe(false);
  });

  it('GR-4 counts a part that the library does not have as a difference', () => {
    measured('a', 0);
    measured('menu', 5);
    measured('section-demo', 40);
    const list = [...specimen('a'), ...specimen('menu', 'missing')];
    const { lines, markdown } = reportOf(out, [...list, ...specimen('section-demo', 'page')]);
    expect(lines[0]).toContain('1 specimens match, 1 differ (1 of them are not in the library)');
    expect(lines[0]).toContain(
      '5 pixels differ in the specimens, 40 pixels differ in the sections',
    );
    expect(markdown).toContain('| menu | missing | Button | 5 | 12 | 8×9 | 8×7 |');
  });
});
