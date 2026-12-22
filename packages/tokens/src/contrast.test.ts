import { describe, test } from 'vitest';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  ContrastError,
  checkPairs,
  contrastRatio,
  darkPairs,
  lightPairs,
  composite,
  mix,
  pairsByMode,
  parseColour,
  tokenResolver,
  withAlpha,
  type Mode,
  type Pair,
  type Resolve,
} from './contrast.ts';

type Row = readonly [name: string, fg: string, bg: string, ratio: number, need: number];

const c5: readonly Row[] = [
  ['light: text on page', '#0D0D0D', '#F5F4F0', 17.66, 4.5],
  ['light: text on surface', '#0D0D0D', '#ECEBE7', 16.29, 4.5],
  ['light: muted on page', '#5C5C5A', '#F5F4F0', 6.09, 4.5],
  ['light: muted on surface', '#5C5C5A', '#ECEBE7', 5.62, 4.5],
  ['light: subtle edge on page', '#868583', '#F5F4F0', 3.35, 3],
  ['light: on-seal on seal', '#FFFFFF', '#BD4D00', 4.97, 4.5],
  ['light: seal on page', '#BD4D00', '#F5F4F0', 4.52, 3],
  ['light: seal on surface', '#BD4D00', '#ECEBE7', 4.17, 3],
  ['light: text on B1 on page', '#0D0D0D', '#E5E4E0', 15.28, 4.5],
  ['light: text on B1 on surface', '#0D0D0D', '#DCDBD8', 14.04, 4.5],
  ['light: muted icon on B1 on surface', '#5C5C5A', '#DCDBD8', 4.84, 3],
  ['light: title on mesh-spot', '#0D0D0D', '#D3C5B8', 11.52, 4.5],
  ['light: lead on mesh-spot', '#5C5C5A', '#D3C5B8', 3.97, 3],
  ['light: text on side', '#0D0D0D', '#ECEBE7', 16.29, 4.5],
  ['light: muted on side', '#5C5C5A', '#ECEBE7', 5.62, 4.5],
  ['light: subtle edge on side', '#868583', '#ECEBE7', 3.09, 3],
  ['light: seal on side', '#BD4D00', '#ECEBE7', 4.17, 3],
  ['dark: text on page', '#F5F5F5', '#171717', 16.44, 4.5],
  ['dark: text on surface', '#F5F5F5', '#1F1F1F', 15.12, 4.5],
  ['dark: text on side', '#F5F5F5', '#111111', 17.32, 4.5],
  ['dark: muted on page', '#8F8F8F', '#171717', 5.54, 4.5],
  ['dark: muted on surface', '#8F8F8F', '#1F1F1F', 5.1, 4.5],
  ['dark: on-seal on seal', '#0D0D0D', '#D96629', 5.44, 4.5],
  ['dark: seal on page', '#D96629', '#171717', 5.02, 3],
  ['dark: seal on surface', '#D96629', '#1F1F1F', 4.62, 3],
  ['dark: text on B1 on page', '#F5F5F5', '#272727', 13.7, 4.5],
  ['dark: text on B1 on surface', '#F5F5F5', '#2E2E2E', 12.46, 4.5],
  ['dark: muted icon on B1 on surface', '#8F8F8F', '#2E2E2E', 4.2, 3],
  ['dark: title on mesh-spot', '#F5F5F5', '#443228', 11.12, 4.5],
  ['dark: lead on mesh-spot', '#8F8F8F', '#443228', 3.75, 3],
  ['dark: muted on side', '#8F8F8F', '#111111', 5.84, 4.5],
  ['dark: subtle edge on side', '#6D6D6D', '#111111', 3.65, 3],
  ['dark: seal on side', '#D96629', '#111111', 5.29, 3],
  ['light: line on page', '#D5D4D0', '#F5F4F0', 1.35, 0],
  ['dark: line on page', '#333333', '#171717', 1.42, 0],
];

const c4States = [
  ['working', '#5A82B3', '#D6DDE4', 14.18, '#27313C', 12.11],
  ['waiting-for-input', '#8B835B', '#E0DDD2', 14.29, '#333127', 11.97],
  ['error', '#AB544D', '#E6D4CF', 13.59, '#3B2624', 12.94],
  ['done', '#719470', '#DBE1D6', 14.58, '#2D352C', 11.62],
] as const;

const c4: readonly Row[] = c4States.flatMap(
  ([state, , lightWash, lightRatio, darkWash, darkRatio]): Row[] => [
    [`light: text on the ${state} wash`, '#0D0D0D', lightWash, lightRatio, 4.5],
    [`dark: text on the ${state} wash`, '#F5F5F5', darkWash, darkRatio, 4.5],
  ],
);

const l4: readonly Row[] = [
  ['light: subtle edge on surface', '#868583', '#ECEBE7', 3.09, 3],
  ['dark: subtle edge on page', '#6D6D6D', '#171717', 3.46, 3],
  ['dark: subtle edge on surface', '#6D6D6D', '#1F1F1F', 3.19, 3],
];

const k9OwnerAnswer: readonly Row[] = [
  ['light: chart context on page', '#8D8C8A', '#F5F4F0', 3.05, 3],
  ['light: chart context on surface', '#888785', '#ECEBE7', 3.01, 3],
  ['dark: chart context on page', '#7B7B7B', '#171717', 4.24, 3],
  ['dark: chart context on surface', '#7F7F7F', '#1F1F1F', 4.12, 3],
];

const rows: readonly (readonly [string, readonly Row[]])[] = [
  ['C-5', c5],
  ['C-4', c4],
  ['L-4', l4],
  ['K-9 owner answer 2026-12-22', k9OwnerAnswer],
];

const c1c2: readonly (readonly [path: string, light: string, dark: string])[] = [
  ['color.text', '#0D0D0D', '#F5F5F5'],
  ['color.muted', '#5C5C5A', '#8F8F8F'],
  ['color.subtle', '#868583', '#6D6D6D'],
  ['color.line', '#D5D4D0', '#333333'],
  ['color.surface', '#ECEBE7', '#1F1F1F'],
  ['color.page', '#F5F4F0', '#171717'],
  ['color.side', '#ECEBE7', '#111111'],
  ['color.seal', '#BD4D00', '#D96629'],
  ['color.on-seal', '#FFFFFF', '#0D0D0D'],
  ['color.mesh-spot', '#D3C5B8', '#443228'],
];

const fixture = (mode: Mode, change: Readonly<Record<string, string>> = {}): Resolve => {
  const values: Record<string, string> = Object.fromEntries(
    c1c2.map(([path, light, dark]) => [path, mode === 'light' ? light : dark]),
  );
  values['color.chart-context'] = withAlpha(values['color.text'] ?? '', 0.45);
  for (const [state, colour, lightWash, , darkWash] of c4States) {
    values[`color.agent.${state}`] = colour;
    values[`color.agent.${state}-wash`] = mode === 'light' ? lightWash : darkWash;
  }
  Object.assign(values, change);
  return (path) => values[path] ?? '';
};

const round2 = (value: number): number => Math.round(value * 100) / 100;

describe('the WCAG 2.2 ratio matches each ratio of the rule tables to 0.01', () => {
  for (const [rule, table] of rows) {
    for (const [name, fg, bg, ratio] of table) {
      test(`${rule}: ${name}`, () => {
        assert.equal(round2(contrastRatio(fg, bg)), ratio);
      });
    }
  }
});

test('checkPairs passes each pair on the C-1, C-2 and C-4 values, as its rule row says', () => {
  const all = rows.flatMap(([, table]) => table);
  for (const mode of ['light', 'dark'] as const) {
    const unmatched: string[] = [];
    for (const result of checkPairs(fixture(mode), pairsByMode[mode])) {
      const row = all.find(([name]) => name === result.name);
      if (row === undefined) {
        unmatched.push(result.name);
        continue;
      }
      assert.equal(result.bg, row[2], result.name);
      assert.equal(result.need, row[4], result.name);
      assert.equal(result.fg, row[1], result.name);
      assert.ok(Math.abs(result.ratio - row[3]) <= 0.01, `${result.name} ${result.ratio}`);
    }
    assert.deepEqual(unmatched, [`${mode}: chart context on side`]);
  }
});

test('B1 is ink at 7%, a wash is 20% or 24% of its state and K-9 is 45% of the text', () => {
  const derived: [string, number, string, string][] = [
    ...c4States.flatMap(([, colour, light, , dark]): [string, number, string, string][] => [
      [colour, 0.2, '#F5F4F0', light],
      [colour, 0.24, '#171717', dark],
    ]),
  ];
  for (const [ink, ground, b1, chart] of [
    ['#0D0D0D', '#F5F4F0', '#E5E4E0', '#8D8C8A'],
    ['#0D0D0D', '#ECEBE7', '#DCDBD8', '#888785'],
    ['#F5F5F5', '#171717', '#272727', '#7B7B7B'],
    ['#F5F5F5', '#1F1F1F', '#2E2E2E', '#7F7F7F'],
  ] as const) {
    derived.push([ink, 0.07, ground, b1], [ink, 0.45, ground, chart]);
  }
  for (const [ink, alpha, ground, expected] of derived) {
    assert.equal(mix(ink, alpha, ground), expected, `${ink} at ${alpha} on ${ground}`);
  }
});

describe('the colour arithmetic', () => {
  test('rgba() keeps its exact alpha, so 45% ink gives the K-9 grey', () => {
    assert.deepEqual(parseColour('rgba(13, 13, 13, 0.45)'), { r: 13, g: 13, b: 13, a: 0.45 });
    assert.equal(composite(withAlpha('#F5F5F5', 0.45), '#1F1F1F'), '#7F7F7F');
  });

  test('a bad colour, a ground with alpha or a bad alpha throws', () => {
    assert.throws(() => parseColour('#FFF'), /#RRGGBB/);
    assert.throws(() => parseColour('rgba(256, 0, 0, 1)'), /rgba/);
    assert.throws(() => parseColour('rgba(0, 0, 0, 1.5)'), /rgba/);
    assert.throws(() => contrastRatio('#000000', '#FFFFFF80'), /opaque/);
    assert.throws(() => withAlpha('#000000', 1.5), /alpha/);
    assert.throws(() => withAlpha('#000000', Number.NaN), /alpha/);
  });
});

describe('tokenResolver reads the DTCG and Tokens Studio sets of a mode', () => {
  const file = {
    primitive: { palette: { ink: { $value: '#0D0D0D' }, loop: { $value: '{palette.loop}' } } },
    light: {
      color: {
        text: { $value: '{palette.ink}' },
        bad: { $value: '{palette.loop}' },
        chart: { $value: 'rgba({palette.ink}, 0.45)' },
      },
    },
    dark: { color: { text: { $value: '#F5F5F5' }, chart: { $value: 'rgba(#F5F5F5, 0.45)' } } },
    $themes: [
      { id: 'light', selectedTokenSets: { primitive: 'source', light: 'enabled' } },
      {
        id: 'dark',
        selectedTokenSets: { primitive: 'source', dark: 'enabled', light: 'disabled' },
      },
    ],
  };

  test('an alias resolves to its primitive, and each mode reads its own set', () => {
    assert.equal(tokenResolver(file, 'light')('color.text'), '#0D0D0D');
    assert.equal(tokenResolver(file, 'dark')('color.text'), '#F5F5F5');
    assert.equal(tokenResolver(file, 'light')('color.chart'), 'rgba(13, 13, 13, 0.45)');
    assert.equal(tokenResolver(file, 'dark')('color.chart'), 'rgba(245, 245, 245, 0.45)');
  });

  test('a missing token, an alias loop or a missing theme throws', () => {
    assert.throws(() => tokenResolver(file, 'dark')('color.bad'), /dark: no colour value/);
    assert.throws(() => tokenResolver(file, 'light')('color.bad'), /loop/);
    assert.throws(() => tokenResolver({ $themes: [] }, 'light'), /no theme "light"/);
  });
});

const tokensPath = join(import.meta.dirname, '..', 'tokens.json');

describe.skipIf(!existsSync(tokensPath))('each pair of tokens.json passes', () => {
  for (const mode of ['light', 'dark'] as const) {
    test(mode, () => {
      const file = JSON.parse(readFileSync(tokensPath, 'utf8')) as Record<string, unknown>;
      checkPairs(tokenResolver(file, mode), pairsByMode[mode]);
    });
  }
});

describe('a failing pair is named in the error', () => {
  test('a darker light surface fails the chart context pair', () => {
    const resolve = fixture('light', { 'color.surface': '#E5E4E0' });
    assert.throws(
      () => checkPairs(resolve, lightPairs),
      (error: unknown) =>
        error instanceof ContrastError &&
        error.message.includes('light: chart context on surface') &&
        error.failures.every((failure) => failure.name.startsWith('light:')),
    );
  });

  test('a bad pair throws with its name and its ratio', () => {
    const bad: Pair = { name: 'bad: line as text', fg: 'color.line', bg: 'color.page', need: 4.5 };
    assert.throws(
      () => checkPairs(fixture('light'), [lightPairs[0] as Pair, bad]),
      (error: unknown) =>
        error instanceof ContrastError &&
        error.failures.length === 1 &&
        /bad: line as text: #D5D4D0 on #F5F4F0 is 1\.35:1, needs 4\.5:1/.test(error.message),
    );
  });

  test('a missing token names the pair and the path', () => {
    const pair: Pair = { name: 'no such token', fg: 'color.nothing', bg: 'color.page', need: 3 };
    assert.throws(() => checkPairs(fixture('dark'), [pair]), /no such token.*color\.nothing/);
  });

  test('a value that is not a colour names the pair', () => {
    const resolve = fixture('dark', { 'color.seal': '{color.red.600}' });
    assert.throws(() => checkPairs(resolve, darkPairs), /dark: on-seal on seal.*not a colour/);
  });

  test('an empty pair list throws', () => {
    assert.throws(() => checkPairs(fixture('light'), []), /No contrast pairs/);
  });
});

describe('the pair table', () => {
  const paths = (pair: Pair): string[] =>
    typeof pair.bg === 'string' ? [pair.fg, pair.bg] : [pair.fg, pair.bg.ink, pair.bg.over];

  test('the line colour has no pair: it is decoration only', () => {
    assert.ok([...lightPairs, ...darkPairs].every((pair) => !paths(pair).includes('color.line')));
  });

  test('C-4, C-6: the Badge word is text on each wash at 4.5:1, and the mark has no pair', () => {
    for (const mode of ['light', 'dark'] as const) {
      for (const [state] of c4States) {
        const word = pairsByMode[mode].filter((pair) =>
          paths(pair).includes(`color.agent.${state}-wash`),
        );
        assert.deepEqual(
          word.map((pair) => [pair.fg, pair.need]),
          [['color.text', 4.5]],
          state,
        );
        assert.ok(pairsByMode[mode].every((pair) => !paths(pair).includes(`color.agent.${state}`)));
      }
      const chart = pairsByMode[mode]
        .filter((pair) => pair.fg === 'color.chart-context')
        .map((pair) => `${String(pair.bg)} ${pair.need}`);
      assert.deepEqual(chart, ['color.page 3', 'color.surface 3', 'color.side 3']);
    }
  });
});
