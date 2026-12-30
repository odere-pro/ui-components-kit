import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  bindTableChoice,
  bindTableChoices,
  setLoading,
  showCurrentRow,
  showSort,
} from './table-choices.ts';

const head = (text: string, more = '') =>
  `<th scope="col" ${more}><button type="button" data-ui-sort disabled><span>${text}</span></button></th>`;
const row = (name: string) =>
  `<tr><th scope="row"><button type="button" data-ui-choose-row disabled>${name}</button></th><td><a href="#x">Open</a> 3</td></tr>`;
const HTML = `<div class="ui-table"><table><thead><tr>${head('Store', 'aria-sort="ascending"')}${head('Orders')}</tr></thead><tbody>${row('North')}<tr data-part="detail-row"><td>A note</td></tr>${row('South')}</tbody></table><p data-part="status" role="status" data-text="Loading the orders"></p></div>`;

const find = <T extends HTMLElement = HTMLElement>(selector: string): T => {
  const element = document.querySelector<T>(selector);
  if (!element) throw new Error(`no ${selector}`);
  return element;
};

const setup = () => {
  document.body.innerHTML = HTML;
  const heard: [string, unknown][] = [];
  const box = find('.ui-table');
  for (const type of ['changeSort', 'chooseRow'])
    box.addEventListener(type, (event) => heard.push([type, (event as CustomEvent).detail]));
  return { box, heard };
};

afterEach(() => {
  document.body.innerHTML = '';
});

describe('Q-26 a column name sorts the table', () => {
  it('turns the sorted column round, and starts another column from the top', () => {
    const { box, heard } = setup();
    const stop = bindTableChoice(box);
    find('thead th:nth-child(1) button').click();
    find('thead th:nth-child(2) button span').click();
    showSort(box, { column: 1, direction: 'descending' });
    find('thead th:nth-child(2) button').click();
    expect(heard).toEqual([
      ['changeSort', { column: 0, direction: 'descending' }],
      ['changeSort', { column: 1, direction: 'ascending' }],
      ['changeSort', { column: 1, direction: 'ascending' }],
    ]);
    stop();
  });

  it('shows the sort on 1 column only', () => {
    const { box } = setup();
    showSort(box, { column: 1, direction: 'descending' });
    expect([...box.querySelectorAll('thead th')].map((th) => th.getAttribute('aria-sort'))).toEqual(
      [null, 'descending'],
    );
  });

  it('starts the buttons, also of a row that comes later, and stops them again', async () => {
    const { box, heard } = setup();
    const stop = bindTableChoice(box);
    expect(box.querySelectorAll('button:disabled')).toHaveLength(0);
    const late = find('tbody tr').cloneNode(true) as HTMLElement;
    late.querySelector('button')?.setAttribute('disabled', '');
    find('tbody').append(late);
    expect(box.querySelectorAll('button:disabled')).toHaveLength(1);
    await vi.waitFor(() => expect(box.querySelectorAll('button:disabled')).toHaveLength(0));
    stop();
    stop();
    expect(box.querySelectorAll('button:disabled')).toHaveLength(5);
    find('tbody td').click();
    expect(heard).toEqual([]);
  });

  it('binds a table 1 time', () => {
    const { box, heard } = setup();
    const stops = [bindTableChoices(document), bindTableChoices(document), bindTableChoice(box)];
    find('thead button').click();
    expect(heard).toHaveLength(1);
    stops.forEach((stop) => stop());
  });

  it('binds a table 1 time, also with a second copy of core on the page', async () => {
    const { box, heard } = setup();
    vi.resetModules();
    const second = await import('./table-choices.ts');
    expect(second.bindTableChoice).not.toBe(bindTableChoice);
    const stops = [bindTableChoice(box), second.bindTableChoice(box)];
    find('thead button').click();
    find('tbody button').click();
    expect(heard).toHaveLength(2);
    stops.forEach((stop) => stop());
    expect(find('table').hasAttribute('data-ui-choices-bound')).toBe(false);
  });

  it('sends nothing while the table loads', () => {
    const { box, heard } = setup();
    const stop = bindTableChoice(box);
    setLoading(box, true);
    expect(find('table').getAttribute('aria-busy')).toBe('true');
    expect(find('[role="status"]').textContent).toBe('Loading the orders');
    find('thead button').click();
    expect(heard).toEqual([]);
    setLoading(box, false);
    expect(find('table').hasAttribute('aria-busy')).toBe(false);
    expect(find('[role="status"]').textContent).toBe('');
    find('thead button').click();
    expect(heard).toHaveLength(1);
    stop();
  });

  it('does not repeat a held key', () => {
    const { box } = setup();
    const stop = bindTableChoice(box);
    const press = (repeat: boolean) =>
      find('thead button').dispatchEvent(
        new KeyboardEvent('keydown', { key: 'Enter', repeat, bubbles: true, cancelable: true }),
      );
    expect(press(false)).toBe(true);
    expect(press(true)).toBe(false);
    stop();
  });
});

describe('Q-27 a press on a row chooses it', () => {
  it('counts the rows with no note, for the button and for each other place', () => {
    const { box, heard } = setup();
    const stop = bindTableChoice(box);
    find('tbody tr:nth-child(3) button').click();
    find('tbody tr:nth-child(3) td').click();
    find('tbody tr:nth-child(1) a').click();
    find('[data-part="detail-row"] td').click();
    expect(heard).toEqual([
      ['chooseRow', { row: 1 }],
      ['chooseRow', { row: 1 }],
    ]);
    stop();
  });

  it('shows 1 current row, or none', () => {
    const { box } = setup();
    showCurrentRow(box, 1);
    expect(box.querySelectorAll('[aria-current="true"]')).toHaveLength(2);
    expect(find('tbody tr:nth-child(3)').getAttribute('aria-current')).toBe('true');
    showCurrentRow(box);
    expect(box.querySelectorAll('[aria-current]')).toHaveLength(0);
  });

  it('leaves a row with no button alone', () => {
    const { box, heard } = setup();
    find('tbody tr:nth-child(1) button').remove();
    const stop = bindTableChoice(box);
    find('tbody tr:nth-child(1) td').click();
    expect(heard).toEqual([]);
    stop();
  });
});
