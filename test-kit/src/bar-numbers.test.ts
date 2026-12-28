import { beforeEach, expect, test } from 'vitest';
import { numbersPlaced, numbersFit, numbersStyled } from './bar-numbers.ts';
import { addHtml, addStyle, clearPage } from './testing/page.ts';

beforeEach(() => {
  clearPage();
  addStyle(
    ':root { --ui-color-page: #ffffff; --ui-color-text: #000000; --ui-color-muted: #555555; }',
  );
  addStyle(`
    [data-part='plot'] { position: relative; display: flex; gap: 8px; block-size: 201px;
      border-block-end: 1px solid; font: 13px/21px sans-serif; text-align: center; }
    [data-part='step'] { display: flex; flex-direction: column; justify-content: flex-end; inline-size: 60px;
      min-inline-size: 0; }
    [data-part='step'] > svg { display: block; flex: none; }
    [data-part='number'] { margin-block-end: 5px; color: #555555; font-weight: 400;
      font-variant-numeric: tabular-nums; }
    [data-part='number']:has(~ [data-marked]) { color: #000000; font-weight: 500; }
    [data-part='plot'] > svg { position: absolute; inset: 0; overflow: visible; }
    table { position: absolute; top: 400px; }
  `);
});

type Column = { number?: string; cell?: string; height: number; lift?: number; style?: string };

const chart = (columns: Column[], line?: number): HTMLElement => {
  const marked = columns.length - 1;
  const steps = columns.map(({ number, height, lift, style }, i) => {
    const text =
      number === undefined
        ? ''
        : `<span data-part="number" style="${style ?? ''}">${number}</span>`;
    const spacer = lift === undefined ? '' : `<svg width="100%" height="${String(lift)}%"></svg>`;
    const mark = i === marked ? 'data-marked' : '';
    return `<div data-part="step">${text}${spacer}<svg data-part="bar" ${mark} width="100%" height="${String(height)}%"></svg></div>`;
  });
  const target =
    line === undefined
      ? ''
      : `<svg width="100%" height="100%"><line data-part="target" x1="0" x2="100%" y1="${String(100 - line)}%" y2="${String(100 - line)}%" stroke="black"></line></svg>`;
  const rows = columns.map(
    ({ number, cell }) => `<tr><th>a</th><td>${cell ?? number ?? ''}</td></tr>`,
  );
  return addHtml(
    `<div data-part="plot">${steps.join('')}${target}</div><table><tbody>${rows.join('')}</tbody></table>`,
  );
};

const good: Column[] = [
  { number: '4', height: 20 },
  { number: '8 s', height: 60 },
];

test('numbersStyled passes for a number on each bar, and for only the marked one over 12', async () => {
  await numbersStyled(chart(good), '--ui-color-page');
});

test('numbersStyled passes with 13 bars and 1 number', async () => {
  const many: Column[] = Array.from({ length: 12 }, () => ({ height: 10 }));
  await numbersStyled(chart([...many, { number: '8', height: 60 }]), '--ui-color-page');
});

test.each([
  ['a bar with no number', [{ height: 20 }, { number: '8', height: 60 }]],
  ['a unit on a bar that is not marked', [{ number: '4 s', height: 20 }, ...good.slice(1)]],
  ['a marked number that is not its cell', [good[0], { number: '8', cell: '8 s', height: 60 }]],
  ['a second strong number', [{ number: '4', height: 20, style: 'font-weight: 500' }, good[1]]],
  [
    'a number off the centre of its bar',
    [{ number: '4', height: 20, style: 'text-align: left' }, good[1]],
  ],
] as [string, Column[]][])('numbersStyled fails for %s', async (_, columns) => {
  await expect(numbersStyled(chart(columns), '--ui-color-page')).rejects.toThrow();
});

test('numbersFit passes for numbers in their columns, and fails for one that leaves it', async () => {
  await numbersFit(chart(good));
  document.body.replaceChildren();
  const wide = { number: '123456789012345', height: 20, style: 'white-space: nowrap' };
  await expect(numbersFit(chart([wide, ...good.slice(1)]))).rejects.toThrow();
});

test('numbersFit fails for 2 numbers that cover each other', async () => {
  const root = chart([good[0] as Column, { number: '8 s', height: 20 }]);
  const [, second] = root.querySelectorAll<HTMLElement>('[data-part="step"]');
  if (second) second.style.marginInlineStart = '-68px';
  await expect(numbersFit(root)).rejects.toThrow();
});

test('numbersPlaced passes with no target line, and with a number 5 px above a near line', async () => {
  await numbersPlaced(chart(good));
  document.body.replaceChildren();
  await numbersPlaced(
    chart(
      [
        { number: '4', height: 50, lift: 10 },
        { number: '8', height: 80 },
      ],
      60,
    ),
  );
});

test('numbersPlaced fails for a number that a near line crosses', async () => {
  const root = chart(
    [
      { number: '4', height: 50 },
      { number: '8', height: 80 },
    ],
    60,
  );
  await expect(numbersPlaced(root)).rejects.toThrow();
});

test('numbersPlaced fails for a far line that crosses a high number', async () => {
  const root = chart(
    [
      { number: 'a a a a a a a a a a a a a a a a a a a a', height: 40 },
      { number: '8', height: 80 },
    ],
    60,
  );
  await expect(numbersPlaced(root)).rejects.toThrow();
});

test('numbersPlaced fails for a number that is not 5 px above its bar, with no line', async () => {
  const far = { number: '4', height: 20, style: 'margin-block-end: 12px' };
  await expect(numbersPlaced(chart([far, ...good.slice(1)]))).rejects.toThrow();
});
