import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, it, vi } from 'vitest';
import { compareWalks, WAIT } from './compare.ts';
import { sortOut } from './exceptions.ts';

vi.setConfig({ testTimeout: WAIT * 2 });

const MENU = `
<button id="menu" aria-expanded="false" aria-controls="list">Menu</button>
<ul id="list" hidden><li><button>Rename</button></li></ul>
<p role="status"></p>
<script>
  const [menu, list, status] = ['#menu', '#list', '[role=status]'].map((one) => document.querySelector(one));
  const open = (isOpen) => { list.hidden = !isOpen; menu.setAttribute('aria-expanded', isOpen); };
  menu.addEventListener('click', () => { open(list.hidden); });
  document.addEventListener('keydown', ({ key }) => { if (key === 'Escape') { open(false); menu.focus(); } });
  list.addEventListener('click', () => { setTimeout(() => { status.textContent = 'Renamed'; }, 400); });
</script>`;

const siteWith = (body: string, id = 'menu--default', tags = ['dev']): string => {
  const folder = mkdtempSync(join(tmpdir(), 'walk-'));
  const story = { id, type: 'story', tags, importPath: './src/Menu.stories.ts' };
  writeFileSync(join(folder, 'index.json'), JSON.stringify({ entries: { menu: story } }));
  writeFileSync(
    join(folder, 'iframe.html'),
    `<!doctype html><div id="storybook-root">${body}</div>
    <script>
      const finished = [{ storyId: '${id}', status: 'success' }];
      window.__STORYBOOK_PREVIEW__ = { channel: { last: () => finished } };
    </script>`,
  );
  return folder;
};

const walk = (body: string) =>
  compareWalks([
    { name: 'one', folder: siteWith(MENU) },
    { name: 'two', folder: siteWith(body) },
  ]);

const change = (from: string, to: string): string => {
  expect(MENU).toContain(from);
  return MENU.replace(from, to);
};

it('2 equal libraries have no difference, also with other ids and classes', async () => {
  const other = MENU.replaceAll('list"', 'names"').replace("'#list'", "'#names'");
  const { stories, walks, steps, differences } = await walk(
    other.replace('<button>', '<button class="ui-button" data-framework="two">'),
  );
  expect(differences).toEqual([]);
  expect([stories, walks]).toEqual([['menu--default'], 2]);
  expect(steps).toBeGreaterThan(8);
});

it.each([
  ['a key that does nothing', "key === 'Escape'", "key === 'End'", 'Tab 1, Escape'],
  [
    'a state that the ARIA does not tell',
    "menu.setAttribute('aria-expanded', isOpen);",
    '',
    'Tab 1, Enter',
  ],
  ['no words after the work', "'Renamed'", "''", 'inside'],
  ['another place of the focus', '<ul id', '<a href="#menu">Help</a><ul id', 'the start'],
  ['another size', '<button id="menu"', '<button style="padding: 9px" id="menu"', 'the start'],
])('finds %s', async (_, from, to, move) => {
  const { differences } = await walk(change(from, to));
  expect(differences.length).toBeGreaterThan(0);
  expect(differences.map(({ detail }) => detail).join('\n')).toContain(move);
});

it('2 libraries are equal when 1 of them takes the unknown attributes out after a press', async () => {
  const clean = `<script>
    document.addEventListener('click', () => {
      for (const button of document.querySelectorAll('button'))
        for (const { name } of [...button.attributes])
          if (name.startsWith('data-')) button.removeAttribute(name);
    });
  </script>`;
  const two = '<button>Save</button><button>Send</button>';
  const { differences } = await compareWalks([
    { name: 'one', folder: siteWith(two) },
    { name: 'two', folder: siteWith(two + clean) },
  ]);
  expect(differences).toEqual([]);
});

it('clicks a control that a press opened only when its scroll has ended', async () => {
  const page = (words: string) => `
<button id="more">More</button>
<div style="block-size: 2000px"></div>
<button id="last" hidden>Last</button>
<p role="status"></p>
<script>
  let hasScrolled = false;
  const last = document.querySelector('#last');
  document.querySelector('#more').addEventListener('click', () => { last.hidden = false; });
  window.addEventListener('scrollend', () => { hasScrolled = true; });
  last.addEventListener('click', () => { document.querySelector('[role=status]').textContent = ${words}; });
</script>`;
  const { differences } = await compareWalks([
    { name: 'one', folder: siteWith(page("'after the scroll'")) },
    { name: 'two', folder: siteWith(page("hasScrolled ? 'after the scroll' : 'too early'")) },
  ]);
  expect(differences.filter((one) => one.walk === 'pointer')).toEqual([]);
});

it('finds an error of the page', async () => {
  const { differences } = await walk(change("'Renamed'", 'missing.name'));
  expect(differences[0]?.detail).toContain('missing is not defined');
});

it('a listed story is no fault, and a listed story that is equal is told', () => {
  const of = (story: string) => ({ library: 'two', story });
  const difference = (story: string) => ({
    ...of(story),
    walk: 'keyboard',
    detail: 'another focus',
  });
  const listed = ['known', 'equal', 'other'].map((story) => ({ ...of(story), reason: 'A reason' }));
  const unsteady = {
    ...of('new'),
    story: 'at times',
    reason: 'A reason',
    sometimes: true as const,
  };
  const walked = ['known', 'equal', 'new', 'at times'].map(of);
  const { faults, equalNow } = sortOut([difference('known'), difference('new')], walked, [
    ...listed,
    unsteady,
  ]);
  expect(faults.map(({ story }) => story)).toEqual(['new']);
  expect(equalNow.map(({ story }) => story)).toEqual(['equal']);
});

it('a guide page can show its own code and stand lower, but it must do the same', async () => {
  const code = `<p>Vue</p>${MENU}`.replace('</ul>', '</ul><pre>more code</pre>');
  const base = `<p>Astro</p>${MENU}`.replace('</ul>', '</ul><pre>code</pre>');
  const compare = async (body: string) => {
    const { differences } = await compareWalks([
      { name: 'one', folder: siteWith(base, 'guide-menu--page') },
      { name: 'two', folder: siteWith(body, 'guide-menu--page') },
    ]);
    return differences.length;
  };
  expect(await compare(code)).toBe(0);
  expect(await compare(code.replace("'Renamed'", "'Done'"))).toBe(2);
});

it('leaves out a story of the guide that is only a test', async () => {
  const site = siteWith(MENU, 'guide-menu--test', ['test']);
  const { stories } = await compareWalks([
    { name: 'one', folder: site },
    { name: 'two', folder: site },
  ]);
  expect(stories).toEqual([]);
});
