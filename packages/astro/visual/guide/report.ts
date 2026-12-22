import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Specimen } from '../../src/guide/specimens/specimen.ts';
import type { Measure, Result } from './compareGuide.ts';

export const measures: readonly Measure[] = ['shipped', 'guide-fonts'];

type Row = { specimen: Specimen; result: Result | undefined };

const rowsOf = (out: string, specimens: readonly Specimen[], measure: Measure): Row[] =>
  specimens.map((specimen) => {
    const path = join(out, measure, `${specimen.id}.json`);
    const result = existsSync(path)
      ? (JSON.parse(readFileSync(path, 'utf8')) as Result)
      : undefined;
    return { specimen, result };
  });

const pixelsOf = (rows: readonly Row[]) =>
  rows.reduce((sum, { result }) => sum + (result?.pixels ?? 0), 0);

export const summaryOf = (rows: readonly Row[]) => {
  const parts = rows.filter(({ specimen }) => specimen.drawnBy !== 'page');
  const measured = parts.filter(({ result }) => result !== undefined);
  const match = measured.filter(({ result }) => result?.pixels === 0);
  const missing = measured.filter(({ specimen }) => specimen.drawnBy === 'missing');
  const sections = rows.filter(({ specimen }) => specimen.id === `section-${specimen.section}`);
  return {
    match: match.length,
    differ: measured.length - match.length,
    missing: missing.length,
    pixels: pixelsOf(measured),
    sectionPixels: pixelsOf(sections),
    notMeasured: rows.filter(({ result }) => result === undefined).length,
  };
};

const size = ([width, height]: [number, number]) => `${String(width)}×${String(height)}`;

const line = ({ specimen: { id, drawnBy, part }, result }: Row) => {
  const values =
    result === undefined
      ? ['not measured', '', '', '']
      : [result.pixels, result.strongest, size(result.guide), size(result.story)].map(String);
  return `| ${[id, drawnBy, part, ...values].join(' | ')} |`;
};

export const reportOf = (out: string, specimens: readonly Specimen[]) => {
  const all = measures.map((measure) => {
    const rows = rowsOf(out, specimens, measure);
    const sum = summaryOf(rows);
    const count = [
      `${String(sum.match)} specimens match`,
      `${String(sum.differ)} differ (${String(sum.missing)} of them are not in the library)`,
      `${String(sum.pixels)} pixels differ in the specimens`,
      `${String(sum.sectionPixels)} pixels differ in the sections`,
      `${String(sum.notMeasured)} not measured`,
    ].join(', ');
    return {
      line: `${measure}: ${count}.`,
      same: rows.length > 0 && rows.every(({ result }) => result?.pixels === 0),
      markdown: [
        `## ${measure}`,
        `${count}.`,
        [
          '| Specimen | Drawn by | Part | Different pixels | Strongest step of 255 | Guide size | Story size |',
          '|---|---|---|---|---|---|---|',
          ...rows.map(line),
        ].join('\n'),
      ].join('\n\n'),
    };
  });
  return {
    same: all.every(({ same }) => same),
    markdown: `# Comparison with the guide\n\n${all.map(({ markdown }) => markdown).join('\n\n')}\n`,
    lines: all.map((measure) => measure.line),
  };
};
