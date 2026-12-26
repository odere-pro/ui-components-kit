import { test } from 'vitest';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { cssPath, readTokens, systemModes } from '../build.mjs';
import { checkPairs, contrastRatio, printPairs, tokenResolver } from './contrast.ts';
import { flatten, read, tableRows } from './testing/rules.js';

const file = readTokens() as Record<string, unknown>;
const colour = read('docs/design/colour.md');
const resolvePrint = tokenResolver(file, 'print');
const printPaths = [...flatten(file.print as Record<string, unknown>).keys()];
const states = printPaths
  .filter((path) => path.startsWith('color.agent.') && !path.endsWith('-wash'))
  .map((path) => path.slice('color.agent.'.length));

const hex = (cell: string): string => {
  const found = /`(#[0-9A-F]{6})`/i.exec(cell);
  assert.ok(found, `${cell} has no colour`);
  return found[1].toUpperCase();
};

const pathsOf = (role: string): string[] => {
  if (role === 'state mark') return states.map((state) => `color.agent.${state}`);
  if (role === 'wash') return states.map((state) => `color.agent.${state}-wash`);
  return [`color.${role.replace(/ /g, '-')}`];
};

test('T-15 each print token has the value of its row in C-8', () => {
  const rows = tableRows(colour, '## Print mode (C-8)');
  assert.ok(rows.length > 0, 'C-8 has no rows');
  assert.equal(states.length, 4);
  const covered: string[] = [];
  for (const [role, value] of rows) {
    for (const path of pathsOf(role)) {
      assert.equal(resolvePrint(path).toUpperCase(), hex(value), `print ${path}`);
      covered.push(path);
    }
  }
  const colours = printPaths.filter(
    (path) =>
      !['color.chart-context', 'color.scrim'].includes(path) &&
      !/^color\.(series|mesh|diagram)\./.test(path),
  );
  assert.deepEqual(covered.sort(), colours.sort());
});

test('T-15 each print pair passes and has the ratio of its print row in C-5', () => {
  const rows = tableRows(colour, '## Contrast (C-5)')
    .filter(([pair]) => pair.startsWith('Print:'))
    .map(([pair, colours, ratio, need]) => {
      const [fg, bg] = [...colours.matchAll(/`(#[0-9A-F]{6})`/gi)].map(([, value]) =>
        value.toUpperCase(),
      );
      return {
        pair,
        fg,
        bg,
        ratio: Number.parseFloat(ratio),
        need: Number(/([\d.]+):1/.exec(need)?.[1]),
      };
    });
  assert.ok(rows.length > 0, 'C-5 has no print rows');
  const used = new Set<string>();
  const results = checkPairs(resolvePrint, printPairs);
  assert.equal(results.length, printPairs.length);
  for (const result of results) {
    const same = rows.filter(({ fg, bg }) => fg === result.fg && bg === result.bg);
    const row =
      same.find(({ need }) => need === result.need) ?? same.find(({ need }) => need > result.need);
    assert.ok(row, `${result.name}: ${result.fg} on ${result.bg} has no print row in C-5`);
    assert.equal(Math.round(contrastRatio(row.fg, row.bg) * 100) / 100, row.ratio, row.pair);
    used.add(row.pair);
  }
  const unused = rows.map(({ pair }) => pair).filter((pair) => !used.has(pair));
  assert.deepEqual(unused, []);
});

test('T-15 dist/tokens.css has a print block that comes last and equals the print mode block', () => {
  const css = readFileSync(cssPath, 'utf8');
  const body = (start: number): string => css.slice(css.indexOf('{', start) + 1);
  const media = css.indexOf('@media print {');
  assert.ok(media >= 0, 'no @media print block');
  for (const mode of systemModes)
    assert.ok(media > css.indexOf(`@media (prefers-color-scheme: ${mode})`), mode);
  const inner = body(media);
  assert.ok(
    inner.trimStart().startsWith(':root:not([data-mode]), [data-mode] {'),
    'the print selector',
  );
  const end = css.indexOf('\n}', media);
  assert.equal(css.slice(end).trim(), '}', 'the print block is not last');
  const values = (text: string): string[] =>
    text
      .slice(0, text.indexOf('}'))
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
  const printBlock = body(css.indexOf("[data-mode='print'] {"));
  assert.deepEqual(values(inner.slice(inner.indexOf('{') + 1)), values(printBlock));
  assert.equal(values(printBlock)[0], 'color-scheme: light;');
});

test('T-15 in print the line and the state marks have no pair, and the word is text on each wash', () => {
  const paths = printPairs.flatMap((pair) =>
    typeof pair.bg === 'string' ? [pair.fg, pair.bg] : [pair.fg, pair.bg.ink, pair.bg.over],
  );
  assert.ok(!paths.includes('color.line'));
  for (const state of states) {
    assert.ok(!paths.includes(`color.agent.${state}`), state);
    const word = printPairs.filter((pair) => pair.bg === `color.agent.${state}-wash`);
    assert.deepEqual(
      word.map((pair) => [pair.fg, pair.need]),
      state === 'error' || state === 'done'
        ? [
            ['color.text', 4.5],
            ['color.muted', 3],
          ]
        : [['color.text', 4.5]],
      state,
    );
  }
});

test('PRINT-3 to PRINT-5 C-8 names the card edge, the icons and the chart series in print', () => {
  const rule = colour.slice(colour.indexOf('## Print mode (C-8)'));
  const ink = resolvePrint('color.text').toUpperCase();
  assert.match(rule, /A card takes a 1 px edge in the line colour/);
  assert.equal(resolvePrint('color.line').toUpperCase(), ink, 'the card edge is ink');
  assert.match(rule, /Icons print in ink: the subtle role/);
  assert.equal(resolvePrint('color.subtle').toUpperCase(), ink, 'the icons are ink');
  const series = tableRows(colour, '## Chart series (C-7)');
  assert.equal(series.length, 6);
  const bullet =
    /Each chart series keeps its light value of C-7 in print\. On the paper: ([^\n]+)/.exec(rule);
  assert.ok(bullet, 'C-8 names no chart series');
  for (const [, name, light] of series) {
    const ratio = Math.round(contrastRatio(hex(light), '#FFFFFF') * 100) / 100;
    assert.ok(ratio >= 3, name);
    assert.match(bullet[1], new RegExp(`${name} ${ratio.toFixed(2)}:1`), name);
  }
});
