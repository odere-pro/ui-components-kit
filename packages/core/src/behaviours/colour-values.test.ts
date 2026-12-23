import { test } from 'vitest';
import assert from 'node:assert/strict';
import { colourValues } from '../index.ts';

const { splitColours } = colourValues;

const found = (line: string) =>
  splitColours(line).flatMap(({ text, colour }) => (colour ? [[text, colour.value]] : []));

const texts = (line: string) => found(line).map(([text]) => text);

const nothing = (lines: string[]) => {
  for (const line of lines) assert.deepEqual(texts(line), [], line);
};

test('CV-1 a line gives back its own text, part by part', () => {
  for (const line of [
    '',
    'no colour here',
    '#BD4D00',
    '  --a: #BD4D00; --b: rgb(1 2 3 / 50%);  ',
    'color: #fff#fff rgb(( #',
    'color: "😀" #BD4D00',
  ])
    assert.equal(
      splitColours(line)
        .map(({ text }) => text)
        .join(''),
      line,
    );
  assert.deepEqual(splitColours(''), []);
});

test('CV-2 a hex value with 3, 4, 6 or 8 digits is a colour', () => {
  assert.deepEqual(found('  --seal: #BD4D00;'), [['#BD4D00', '#bd4d00']]);
  assert.deepEqual(found('color: #fa0'), [['#fa0', '#ffaa00']]);
  assert.deepEqual(found('color: #fa08'), [['#fa08', '#ffaa0088']]);
  assert.deepEqual(found('color:#BD4D0080;'), [['#BD4D0080', '#bd4d0080']]);
});

test('CV-2 a hex value in a style, a script, a token file and a text is a colour', () => {
  for (const [line, values] of [
    ['  color: #333;', ['#333']],
    ['  --add: #add;', ['#add']],
    ['  border: 1px solid #ccc;', ['#ccc']],
    ['  background: url(paper.png) #eed;', ['#eed']],
    ['  background: linear-gradient(to right, #123, #456);', ['#123', '#456']],
    ['  "$value": "#111111"', ['#111111']],
    ["  seal: '#BD4D00',", ['#BD4D00']],
    ["  paper: '#fff', ink: '#000',", ['#fff', '#000']],
    ["  shade: '#BD4D0080',", ['#BD4D0080']],
    ['<rect fill="#abc" />', ['#abc']],
    ["const backgroundColor = '#abc';", ['#abc']],
    ["chalk.hex('#123')", ['#123']],
    ['| seal | `#BD4D00` | #D96629 |', ['#BD4D00', '#D96629']],
    ['The seal goes from #BD4D00 to #D96629.', ['#BD4D00', '#D96629']],
    ['bg-[#BD4D00]', ['#BD4D00']],
    ["{ from: '#BD4D00', to: '#D96629' }", ['#BD4D00', '#D96629']],
    ['| page | `#171717` | #EDEDED |', ['#171717', '#EDEDED']],
    ["  ink: '#333333',", ['#333333']],
    ['<td>#BD4D00</td>', ['#BD4D00']],
  ] as const)
    assert.deepEqual(texts(line), values, line);
});

test('CV-3 rgb(), hsl() and oklch() are colours, also with alpha', () => {
  for (const [line, value] of [
    ['rgb(189, 77, 0)', 'rgb(189 77 0)'],
    ['rgb(189 77 0)', 'rgb(189 77 0)'],
    ['rgba(13, 13, 13, 0.07)', 'rgb(13 13 13 / 0.07)'],
    ['rgb(100% 0% 50% / 40%)', 'rgb(255 0 127.5 / 0.4)'],
    ['RGB(1 2 3)', 'rgb(1 2 3)'],
    ['hsl(24, 100%, 37%)', 'hsl(24 100% 37%)'],
    ['hsla(24deg 100% 37% / .5)', 'hsl(24 100% 37% / 0.5)'],
    ['hsl(-0.5turn 10% 20%)', 'hsl(180 10% 20%)'],
    ['oklch(0.55 0.16 45)', 'oklch(0.55 0.16 45)'],
    ['oklch(55% 40% 45deg / 0.5)', 'oklch(0.55 0.16 45 / 0.5)'],
  ])
    assert.deepEqual(found(`a ${line} b`), [[line, value]], line);
});

test('CV-3 a function that the parser cannot read in full is not a colour', () => {
  nothing([
    'rgb(var(--r) 2 3)',
    'rgb(1 2)',
    'rgb(1 2 3 4)',
    'rgb(1, 2 3)',
    'rgb(1, 2, 3 / 0.5)',
    'rgb(300 0 0)',
    'rgb(1 2 3 / 2)',
    'rgb(from red r g b)',
    'rgb(1 2 3',
    'hsl(24 100% 137%)',
    'hsl(24px 100% 37%)',
    'oklch(5 0.1 20)',
    'oklch(0.5 7 20)',
    'oklch(0.5 -0.1 20)',
    'toRgb(1, 2, 3)',
    'my-rgb(1, 2, 3)',
    'rgb(1e9 2 3)',
  ]);
});

test('CV-4 the number of an issue and a hash of a commit are not colours', () => {
  nothing([
    'Fixes #123',
    'Fixes: #123',
    'Closes #105362, #105363',
    '(#123)',
    'Fix the fill (#123)',
    'Colour: tidy the border (#123)',
    'order #105362',
    "  order: '#105362',",
    'color: fixes #123',
    'color: red; /* see #123 */',
    'color: red; // #123',
    'color = "red"  # as in #123',
    'commit #a1b2c3d4',
    'commit a1b2c3d4',
    'commit: "#a1b2c3"',
    'Merge #a539364 now',
    'const issue = "#123";',
    '&#123;',
    '&#x1f4a9;',
  ]);
});

test('CV-4 a link anchor and an id are not colours', () => {
  nothing([
    '<a href="#add">',
    '<Link to="#add">',
    '<a style="color: red" href="#fff">',
    '[colour](#add)',
    '[colour](#BD4D00)',
    '[fill]: #add',
    'guides/colour.md#fade',
    'https://example.com/#ffffff',
    'fill: url(#add);',
    '#add {',
    '#fff { color: red }',
    '#abc123:hover {',
    '#abc123 > li,',
    '#abc123, .card {',
    '.border:hover #add,',
    '[data-color="red"] #add {',
    "document.querySelector('#abc123')",
    "$('#fff').hide()",
    "locator('#ffffff')",
    '<input color="primary" #add>',
    "{ color: 'red', '#add': run }",
    '{#each colours}',
    'see #add and #e2e',
  ]);
});

test('CV-4 a value with another number of digits or a longer word is not a colour', () => {
  nothing([
    'color: #1',
    'color: #12',
    'color: #12345',
    'color: #1234567',
    'color: #123456789',
    'color: #fff-0',
    'color: #ffg',
    'color: #',
  ]);
});

test('CV-5 a text that tries to write markup or style gives no value of its own', () => {
  const attacks = [
    'color: #fff"><script>alert(1)</script>',
    'color: rgb(1 2 3);background:url(//evil.example)',
    'rgb(1 2 3 / 0.5" onload="alert(1))',
    'rgb(1;2;3)',
    'color: #fff;}*{display:none',
    'oklch(0.5 0.1 20/**/)',
    'rgb(1 2 3) url(javascript:alert(1))',
    'color: #ﬀﬀﬀ',
    'rgb(１ 2 3)',
  ];
  const safe = /^(#[0-9a-f]{6}([0-9a-f]{2})?|(rgb|hsl|oklch)\([0-9. %/]+\))$/;
  for (const line of attacks) for (const [, value] of found(line)) assert.match(value ?? '', safe);
  assert.deepEqual(found(attacks[0] ?? ''), [['#fff', '#ffffff']]);
  assert.deepEqual(found(attacks[2] ?? ''), []);
});

test('CV-6 a colour with alpha is marked as transparent, and one with full alpha is not', () => {
  const marks = (line: string) => splitColours(line).flatMap(({ colour }) => colour ?? []);
  for (const line of ['color: #0000', '--a: #BD4D0080', 'rgb(1 2 3 / 0)', 'hsl(1 2% 3% / 99%)'])
    assert.equal(marks(line)[0]?.transparent, true, line);
  for (const line of ['color: #000f', '--a: #BD4D00FF', 'rgb(1 2 3 / 1)', 'oklch(1 0 0 / 100%)'])
    assert.equal(marks(line)[0]?.transparent, false, line);
});

test('CV-7 a line of 1 000 000 characters is read in less than 2 s of processor time', () => {
  const start = process.threadCpuUsage();
  for (const unit of ['color:#BD4D00;', '#fff ', 'rgb(', 'a:', '(', '"', '#fff{', 'rgb(1 2 '])
    splitColours(unit.repeat(Math.ceil(125_000 / unit.length)));
  const { user, system } = process.threadCpuUsage(start);
  assert.ok((user + system) / 1000 < 2000);
});
