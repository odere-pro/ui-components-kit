import { afterEach, beforeEach, expect, test } from 'vitest';
import { firstOf } from './computed.ts';
import * as nav from './nav-page.ts';
import { addHtml, addStyle, clearPage } from './testing/page.ts';

const parts = [
  { number: '1', id: 'one', sections: ['one-a', 'one-b'] },
  { number: '2', id: 'two', sections: [] },
];
const topOf = (id: string) => firstOf(document.body, `#${id}`).getBoundingClientRect().top;

beforeEach(() => {
  clearPage();
  addStyle(':root { --ui-color-strong: #112233; --ui-color-focus: #445566; }');
});
afterEach(() => {
  window.scrollTo(0, 0);
});

test('addParts adds each part with its sections, in order', () => {
  const main = nav.addParts(addHtml(''), parts);
  const found = [...main.querySelectorAll<HTMLElement>('[data-part]')].map((part) => ({
    number: part.dataset.part,
    id: part.id,
    sections: [...part.querySelectorAll('[data-section]')].map(({ id }) => id),
  }));
  expect(found).toEqual(parts);
  expect([...main.querySelectorAll('h2, h3')].map((title) => title.textContent)).toEqual([
    'Part 1',
    'one-a',
    'one-b',
    'Part 2',
  ]);
});

test('scrollTo puts the target at the top, and an unknown id does not move the page', async () => {
  nav.addParts(addHtml(''), parts);
  expect(topOf('one-b')).toBeGreaterThan(0);
  await nav.scrollTo('one-b');
  expect(topOf('one-b')).toBeCloseTo(0, 0);
  await nav.scrollTo('no-such-id');
  expect(topOf('one-b')).toBeCloseTo(0, 0);
});

test('scrollToShare goes to the share of the scroll room', async () => {
  nav.addParts(addHtml(''), parts);
  const room = document.documentElement.scrollHeight - window.innerHeight;
  expect(room).toBeGreaterThan(0);
  await nav.scrollToShare(0.5);
  expect(Math.abs(window.scrollY - room / 2)).toBeLessThanOrEqual(1);
  await nav.scrollToShare(1);
  expect(Math.abs(window.scrollY - room)).toBeLessThanOrEqual(1);
});

test('leavePage removes the page, its scroll and its hash', async () => {
  const main = nav.addParts(addHtml(''), parts);
  await nav.scrollTo('two');
  window.history.replaceState(null, '', '#two');
  nav.leavePage(main);
  expect(document.querySelector('main')).toBeNull();
  expect(window.scrollY).toBe(0);
  expect(window.location.hash).toBe('');
});

const links = (first: string, second: string) =>
  addHtml(`<a href="#one" ${first}>1</a><a href="#two" ${second}>2</a>`);

test('isCurrent passes when the one current link has the href', async () => {
  const root = links('', 'aria-current="true"');
  expect(nav.currentHrefs(root)).toEqual(['#two']);
  await nav.isCurrent(root, '#two');
});

test('isCurrent fails for another link, for no current link and for 2 of them', async () => {
  const current = 'aria-current="true"';
  await expect(nav.isCurrent(links(current, ''), '#two')).rejects.toThrow();
  await expect(nav.isCurrent(links('', ''), '#two')).rejects.toThrow();
  await expect(nav.isCurrent(links(current, current), '#two')).rejects.toThrow();
});

const linkWith = (style: string) => {
  const link = firstOf<HTMLElement>(addHtml(`<a href="#one" style="${style}">1</a>`), 'a');
  link.focus();
  return link;
};

test('currentLine passes for the line of a current link', async () => {
  await nav.currentLine(linkWith('border-left: 1px solid #112233; padding-left: 8px'));
});

test.each([
  ['width', 'border-left: 2px solid #112233; padding-left: 8px'],
  ['style', 'border-left: 1px dashed #112233; padding-left: 8px'],
  ['colour', 'border-left: 1px solid #112234; padding-left: 8px'],
  ['space', 'border-left: 1px solid #112233; padding-left: 9px'],
])('currentLine fails for a wrong %s', async (_, style) => {
  await expect(nav.currentLine(linkWith(style))).rejects.toThrow();
});

const IN_PLACE =
  '.ui-link { color: #000; } .ui-link[aria-current] { color: var(--ui-color-text); }';
const plainLink = (rule: string) => {
  addStyle(`:root { --ui-color-text: #010203; } ${IN_PLACE} ${rule}`);
  return firstOf<HTMLElement>(addHtml('<a class="ui-link" href="#one">1</a>'), 'a');
};

test('currentInPlace passes for a current link that changes only its colour', async () => {
  const link = plainLink('');
  await nav.currentInPlace(link);
  expect(link.getAttribute('aria-current')).toBe('location');
});

test.each([
  ['line', 'border-left: 1px solid #010203; margin-left: -1px'],
  ['space', 'padding-left: 8px; margin-left: -8px'],
  ['move', 'margin-left: 1px'],
  ['colour', 'color: #000'],
])('currentInPlace fails for a wrong %s', async (_, style) => {
  await expect(
    nav.currentInPlace(plainLink(`.ui-link[aria-current] { ${style} }`)),
  ).rejects.toThrow();
});

test('focusRing passes for a link with the focus and its ring', async () => {
  await nav.focusRing(linkWith('outline: 2px solid #445566'));
});

test.each([
  ['style', 'outline: 2px dotted #445566'],
  ['width', 'outline: 1px solid #445566'],
  ['colour', 'outline: 2px solid #445567'],
])('focusRing fails for a wrong %s', async (_, style) => {
  await expect(nav.focusRing(linkWith(style))).rejects.toThrow();
});

test('focusRing fails for a link that has the ring and not the focus', async () => {
  const link = linkWith('outline: 2px solid #445566');
  link.blur();
  await expect(nav.focusRing(link)).rejects.toThrow();
});

test('hoverKeepsLine passes when hover changes only the colour of the line', async () => {
  addStyle('.ui-link:hover { text-decoration-color: var(--ui-color-strong); }');
  await nav.hoverKeepsLine();
});

test.each([
  ['no rule', ''],
  ['another colour', '.ui-link:hover { text-decoration-color: var(--ui-color-text); }'],
  [
    'a second change',
    '.ui-link:hover { text-decoration-color: var(--ui-color-strong); color: red; }',
  ],
])('hoverKeepsLine fails for %s', async (_, css) => {
  addStyle(css);
  await expect(nav.hoverKeepsLine()).rejects.toThrow();
});

const cutLink = (rowStyle = '', title = 'A long name of a section') => {
  addStyle(`
    nav { padding: 10px; }
    li { inline-size: 80px; list-style: none; ${rowStyle} }
    a { display: inline-block; max-inline-size: 100%; line-height: 26px; }
    a { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    a:focus-visible { outline: 2px solid var(--ui-color-focus); outline-offset: 2px; }
  `);
  const page = addHtml(
    `<nav><ul><li><a href="#a" title="${title}">A long name of a section</a></li></ul></nav>`,
  );
  return firstOf<HTMLElement>(page, 'a');
};

test('cutOnOneLine passes for a cut link with its full text in the title', async () => {
  await nav.cutOnOneLine(cutLink());
});

test('cutOnOneLine fails for a title with other words, and for a link that fits', async () => {
  await expect(nav.cutOnOneLine(cutLink('', 'A long name'))).rejects.toThrow();
  clearPage();
  await expect(nav.cutOnOneLine(cutLink('min-inline-size: 400px;'))).rejects.toThrow();
});

test('ringInView fails when the row of the link cuts the ring', async () => {
  await nav.ringInView(cutLink());
  clearPage();
  addStyle(':root { --ui-color-focus: #445566; }');
  await expect(nav.ringInView(cutLink('overflow: hidden;'))).rejects.toThrow(/of the ring in LI/);
});
