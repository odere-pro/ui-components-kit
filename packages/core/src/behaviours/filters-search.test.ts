import { beforeEach, describe, expect, it, vi } from 'vitest';
import { bindFilterBar, changesItems, filteredPart } from './filters.ts';

const card = (title: string, values: string, name?: string): string =>
  `<li data-values="${values}"${name === undefined ? '' : ` data-name="${name}"`}>
    <article><h3>${title}</h3><dl><div hidden></div></dl></article></li>`;

const cards = [
  card('Count only the open orders', 'working'),
  card('Écrire the weekly report', 'error'),
  card('Sort the orders by date', 'error'),
].join('');

const bar = (attributes: string): string =>
  `<div data-ui-filter-bar ${attributes} data-count="{shown} of {total} in {caption}" hidden>
    <div role="group"><button data-value="">All</button><button data-value="error">Error</button></div>
    <p role="status"></p></div>`;

const find = <T extends HTMLElement>(selector: string): T =>
  document.querySelector<T>(selector) as T;

const page = (html: string) => {
  document.body.innerHTML = html;
  const root = find('[data-ui-filter-bar]');
  const stop = bindFilterBar(root);
  return {
    root,
    stop,
    press: (value: string) => find(`button[data-value="${value}"]`).click(),
    type: (text: string) => {
      const input = find<HTMLInputElement>('input');
      input.value = text;
      input.dispatchEvent(new Event('input', { bubbles: true }));
    },
    shown: () =>
      [...document.querySelectorAll<HTMLElement>('#tasks > *, #tasks > tbody > tr')]
        .filter((item) => !item.matches('thead, tbody, caption') && !item.hidden)
        .map((item) => item.querySelector('h3, th')?.textContent),
    said: () => find('[role="status"]').textContent,
  };
};

const TASKS = `<h2 id="title">Tasks</h2><ul id="tasks" aria-labelledby="title">${cards}</ul>`;
const FIELD = '<div id="find-task"><label>Find</label><input type="search"></div>';

beforeEach(() => document.body.replaceChildren());

describe('C-2 a FilterBar filters a list of cards', () => {
  it('shows the bar, hides the item around a card and says the count with the name of the list', () => {
    const { root, press, shown, said } = page(bar('data-list="tasks"') + TASKS);
    expect(root.hidden).toBe(false);
    expect(said()).toBe('3 of 3 in Tasks');
    press('error');
    expect(shown()).toEqual(['Écrire the weekly report', 'Sort the orders by date']);
    expect(said()).toBe('2 of 3 in Tasks');
  });

  it('does not touch an element inside a card, now and after the cleanup', () => {
    const { press, stop, shown, root } = page(bar('data-list="tasks"') + TASKS);
    press('error');
    stop();
    expect(shown()).toHaveLength(3);
    expect(root.hidden).toBe(true);
    expect(document.querySelectorAll('dl > div[hidden]')).toHaveLength(3);
  });

  it('shows each card again at the cleanup, also when the FilterBar names a table by then', () => {
    const { root, press, stop, shown } = page(bar('data-list="tasks"') + TASKS);
    press('error');
    root.removeAttribute('data-list');
    root.dataset.table = 'orders';
    stop();
    expect(shown()).toHaveLength(3);
  });

  it('counts no script and no template of the list as a card', () => {
    const { said } = page(
      `${bar('data-list="tasks"')}<ul id="tasks" aria-label="Tasks">${cards}<template></template><script type="text/plain"></script></ul>`,
    );
    expect(said()).toBe('3 of 3 in Tasks');
  });

  it('reads a card that comes later and a new state of a card at the next press', () => {
    const { press, shown } = page(bar('data-list="tasks"') + TASKS);
    find('#tasks').insertAdjacentHTML('beforeend', card('Send the report', 'error'));
    find('#tasks > li').dataset.values = 'error';
    press('error');
    expect(shown()).toHaveLength(4);
  });

  it('stays hidden with no list, and with a list of which no card has filter values', () => {
    expect(page(bar('data-list="missing"') + TASKS).root.hidden).toBe(true);
    expect(page(`${bar('data-list="tasks"')}<ul id="tasks"><li>A</li></ul>`).root.hidden).toBe(
      true,
    );
  });

  it('works on an empty list that gets its cards later, and names it by its id', () => {
    const { root, said } = page(`${bar('data-list="tasks"')}<ul id="tasks"></ul>`);
    expect(root.hidden).toBe(false);
    expect(said()).toBe('0 of 0 in tasks');
  });
});

describe('C-2 a FilterBar works together with a search by name', () => {
  const both = bar('data-list="tasks" data-search-field="find-task"');

  it('shows an item only when it matches the chip and the text', () => {
    const { press, type, shown, said } = page(FIELD + both + TASKS);
    type('orders');
    expect(shown()).toEqual(['Count only the open orders', 'Sort the orders by date']);
    press('error');
    expect(shown()).toEqual(['Sort the orders by date']);
    expect(said()).toBe('1 of 3 in Tasks');
    type('');
    expect(shown()).toEqual(['Écrire the weekly report', 'Sort the orders by date']);
    press('');
    expect(shown()).toHaveLength(3);
  });

  it('ignores the case, the accents, the spaces and the order of the words', () => {
    const { type, shown, said } = page(FIELD + both + TASKS);
    type('  REPORT   ecrire ');
    expect(shown()).toEqual(['Écrire the weekly report']);
    type('nothing has this name');
    expect(shown()).toEqual([]);
    expect(said()).toBe('0 of 3 in Tasks');
  });

  it('reads data-name before the heading, and the whole text of an item with no heading', () => {
    const list = `<ul id="tasks" aria-label="Tasks">${card('First', 'error', 'Maria')}<li data-values="error">Second</li></ul>`;
    const { type, said } = page(FIELD + both + list);
    type('maria');
    expect(said()).toBe('1 of 2 in Tasks');
    type('first');
    expect(said()).toBe('0 of 2 in Tasks');
    type('second');
    expect(said()).toBe('1 of 2 in Tasks');
  });

  it('searches the rows of a table by their first header cell', () => {
    const rows = ['1042', '1041']
      .map((order) => `<tr data-values="error"><th>${order}</th><td>1040</td></tr>`)
      .join('');
    const { type, shown, said } = page(
      `${FIELD}${bar('data-table="tasks" data-search-field="find-task"')}<table id="tasks"><caption>Orders</caption><tbody>${rows}</tbody></table>`,
    );
    type('104');
    expect(shown()).toEqual(['1042', '1041']);
    type('1040');
    expect(said()).toBe('0 of 2 in Orders');
  });

  it('takes the text that the field has at the start, and the id of the input itself', () => {
    const { said } = page(`<input type="search" id="find-task" value="report">${both}${TASKS}`);
    expect(said()).toBe('1 of 3 in Tasks');
  });

  it('filters by the chips alone with no such field, and finds a field that comes later', () => {
    const { press, type, said } = page(both + TASKS);
    press('error');
    expect(said()).toBe('2 of 3 in Tasks');
    document.body.insertAdjacentHTML('afterbegin', FIELD);
    type('orders');
    expect(said()).toBe('1 of 3 in Tasks');
  });

  it('filters again when a form empties the field, and not for another form', async () => {
    const { type, said } = page(`<form>${FIELD}</form><form></form>${both}${TASKS}`);
    type('report');
    const [first, second] = document.forms;
    second?.reset();
    await vi.waitFor(() => expect(said()).toBe('1 of 3 in Tasks'));
    first?.reset();
    await vi.waitFor(() => expect(said()).toBe('3 of 3 in Tasks'));
  });

  it('ignores another field of the page, and each field after the cleanup', () => {
    const { type, stop, shown } = page(`<input id="other">${bar('data-list="tasks"')}${TASKS}`);
    type('report');
    expect(shown()).toHaveLength(3);
    stop();
    const next = page(FIELD + both + TASKS);
    next.stop();
    next.type('report');
    expect(next.shown()).toHaveLength(3);
  });
});

describe('C-2 what a library watches to filter again', () => {
  it('names the table or the list of a FilterBar', () => {
    expect(filteredPart(page(bar('data-list="tasks"') + TASKS).root)?.id).toBe('tasks');
    expect(filteredPart(page(bar('') + TASKS).root)).toBeNull();
  });

  it('sees a new item and a new value, and no change inside a card', () => {
    const { root } = page(FIELD + bar('data-list="tasks" data-search-field="find-task"') + TASKS);
    const list = find('#tasks');
    const change = (type: string, target: Node) => ({ type, target }) as MutationRecord;
    expect(changesItems(root, change('childList', list), list)).toBe(true);
    expect(changesItems(root, change('attributes', find('#tasks > li')), list)).toBe(true);
    expect(changesItems(root, change('childList', find('article')), list)).toBe(false);
    expect(changesItems(root, change('childList', document.body), list)).toBe(false);
    expect(changesItems(root, change('childList', list), null)).toBe(false);
  });

  it('sees a new name inside a card while the search field has a text', () => {
    const { root, type } = page(
      FIELD + bar('data-list="tasks" data-search-field="find-task"') + TASKS,
    );
    const target = find('h3').firstChild as Node;
    const change = { type: 'characterData', target } as MutationRecord;
    expect(changesItems(root, change, find('#tasks'))).toBe(false);
    type('orders');
    expect(changesItems(root, change, find('#tasks'))).toBe(true);
    expect(changesItems(root, change, find('#find-task'))).toBe(false);
  });
});
