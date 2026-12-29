import { beforeEach, describe, expect, it } from 'vitest';
import {
  bindFilterBar,
  bindFilterBars,
  bindFilters,
  countText,
  filterValues,
  keyboard,
  shows,
} from './filters.ts';

function table(id: string, values: readonly string[], caption?: string) {
  const node = document.createElement('table');
  node.id = id;
  if (caption !== undefined) {
    const title = document.createElement('caption');
    title.textContent = caption;
    node.append(title);
  }
  const head = document.createElement('thead');
  head.append(document.createElement('tr'));
  const body = document.createElement('tbody');
  for (const value of values) {
    const row = document.createElement('tr');
    row.dataset.values = value;
    body.append(row);
  }
  node.append(head, body);
  return node;
}

function filterBar(table: string) {
  const root = document.createElement('div');
  root.dataset.uiFilterBar = '';
  root.dataset.table = table;
  root.dataset.count = '{shown} of {total} orders';
  root.hidden = true;
  const group = document.createElement('div');
  group.setAttribute('role', 'group');
  const buttons = ['', 'Pass', 'Fail'].map((value, i) => {
    const button = document.createElement('button');
    button.dataset.value = value;
    button.setAttribute('aria-pressed', String(i === 0));
    group.append(button);
    return button;
  });
  const status = document.createElement('p');
  status.setAttribute('role', 'status');
  root.append(group, status);
  return { root, buttons, status };
}

function page() {
  document.body.replaceChildren();
  const bar = filterBar('orders');
  const orders = table('orders', ['Pass late', 'Fail', 'Pass']);
  document.body.append(bar.root, orders);
  const rows = [...orders.querySelectorAll<HTMLElement>('tbody tr')];
  return { ...bar, rows };
}

const shown = (rows: readonly HTMLElement[]) => rows.filter((row) => !row.hidden).length;

describe('C-1 filters', () => {
  beforeEach(() => document.body.replaceChildren());

  it('shows a row when the filter is empty or one of its values', () => {
    expect(shows('a b', '')).toBe(true);
    expect(shows('a  b', 'b')).toBe(true);
    expect(shows('a b', 'c')).toBe(false);
    expect(shows('', 'c')).toBe(false);
    expect(countText('{shown} of {total}', 2, 5)).toBe('2 of 5');
    expect(countText('{shown} of {total} rows in {caption}', 2, 5, 'Each order')).toBe(
      '2 of 5 rows in Each order',
    );
  });

  it('shows all rows first and marks the first chip as pressed', () => {
    const { root, buttons, status, rows } = page();
    bindFilters(root, rows);
    expect(buttons.map((b) => b.getAttribute('aria-pressed'))).toEqual(['true', 'false', 'false']);
    expect(shown(rows)).toBe(3);
    expect(status.textContent).toBe('3 of 3 orders');
  });

  it('hides the rows whose data-values do not hold the value of the pressed chip', () => {
    const { root, buttons, status, rows } = page();
    bindFilters(root, rows);
    buttons[1]?.click();
    expect(rows.map((row) => row.hidden)).toEqual([false, true, false]);
    expect(status.textContent).toBe('2 of 3 orders');
    buttons[2]?.click();
    expect(rows.map((row) => row.hidden)).toEqual([true, false, true]);
    expect(buttons.map((b) => b.getAttribute('aria-pressed'))).toEqual(['false', 'false', 'true']);
    expect(status.textContent).toBe('1 of 3 orders');
  });

  it('never hides, moves or counts the total row of a table (Table Q-18)', () => {
    const { root, buttons, status } = page();
    const orders = document.getElementById('orders');
    const foot = document.createElement('tfoot');
    const total = document.createElement('tr');
    foot.append(total);
    orders?.append(foot);
    bindFilterBar(root);
    for (const [button, text] of [
      [buttons[2], '1 of 3 orders'],
      [buttons[0], '3 of 3 orders'],
    ] as const) {
      button?.click();
      expect(total.hidden).toBe(false);
      expect(orders?.lastElementChild).toBe(foot);
      expect(status.textContent).toBe(text);
    }
  });

  it('changes nothing when the pressed chip is pressed again', () => {
    const { root, buttons, rows } = page();
    bindFilters(root, rows);
    buttons[1]?.click();
    buttons[1]?.click();
    expect(buttons.map((b) => b.getAttribute('aria-pressed'))).toEqual(['false', 'true', 'false']);
    expect(shown(rows)).toBe(2);
  });

  it('stops after cleanup', () => {
    const { root, buttons, rows } = page();
    const stop = bindFilters(root, rows);
    stop();
    buttons[2]?.click();
    expect(shown(rows)).toBe(3);
  });

  it('works without a count, without a value and without chips', () => {
    const bar = document.createElement('div');
    const button = document.createElement('button');
    button.setAttribute('data-value', '');
    bar.append(button);
    const row = document.createElement('tr');
    bindFilters(bar, [row]);
    expect(row.hidden).toBe(false);
    bindFilters(document.createElement('div'), [row])();
    expect(row.hidden).toBe(false);
    expect(keyboard).toHaveLength(1);
  });
});

describe('C-1 bindFilterBar finds its table by its id and shows the FilterBar', () => {
  beforeEach(() => document.body.replaceChildren());

  it('removes hidden from the root and reads the body rows of its table', () => {
    const { root, buttons, rows } = page();
    bindFilterBar(root);
    expect(root.hidden).toBe(false);
    buttons[1]?.click();
    expect(shown(rows)).toBe(2);
  });

  it('keeps the FilterBar hidden when no table has its id', () => {
    document.body.replaceChildren();
    const { root, buttons } = filterBar('missing');
    document.body.append(root);
    bindFilterBar(root)();
    expect(root.hidden).toBe(true);
    expect(buttons[0]?.getAttribute('aria-pressed')).toBe('true');
    const empty = filterBar('');
    document.body.append(empty.root);
    bindFilterBar(empty.root);
    expect(empty.root.hidden).toBe(true);
    const none = filterBar('orders');
    delete none.root.dataset.table;
    document.body.append(none.root, table('orders', ['Pass']));
    bindFilterBar(none.root);
    expect(none.root.hidden).toBe(true);
  });

  it('keeps the FilterBar hidden when no row of its table has filter values', () => {
    const { root, buttons, status } = filterBar('orders');
    const orders = table('orders', ['Pass', 'Fail']);
    const rows = [...orders.querySelectorAll<HTMLElement>('tbody tr')];
    for (const row of rows) delete row.dataset.values;
    document.body.append(root, orders);
    bindFilterBar(root);
    expect(root.hidden).toBe(true);
    buttons[1]?.click();
    expect(shown(rows)).toBe(2);
    expect(status.textContent).toBe('');
  });

  it('shows the FilterBar when 1 row has filter values, and when the table has no row yet', () => {
    const { root } = filterBar('orders');
    const orders = table('orders', ['Pass', '']);
    delete orders.querySelector<HTMLElement>('tbody tr:last-child')?.dataset.values;
    const later = filterBar('later');
    document.body.append(root, orders, later.root, table('later', []));
    bindFilterBars(document);
    expect([root.hidden, later.root.hidden]).toEqual([false, false]);
  });

  it('binds a root once, so a second bind adds no second listener', () => {
    const { root, buttons, status, rows } = page();
    bindFilterBar(root);
    bindFilterBar(root);
    buttons[2]?.click();
    expect(shown(rows)).toBe(1);
    expect(status.textContent).toBe('1 of 3 orders');
  });

  it('hides the FilterBar and shows each row again after cleanup', () => {
    const { root, buttons, rows } = page();
    const stop = bindFilterBar(root);
    buttons[2]?.click();
    stop();
    expect(root.hidden).toBe(true);
    expect(shown(rows)).toBe(3);
    bindFilterBar(root);
    expect(root.hidden).toBe(false);
  });

  it('writes the count while the root is still hidden, so the page load says nothing', () => {
    const { root, status } = page();
    const seen: boolean[] = [];
    const write = Object.getOwnPropertyDescriptor(Node.prototype, 'textContent');
    Object.defineProperty(status, 'textContent', {
      set(text: string) {
        seen.push(root.hidden);
        write?.set?.call(this, text);
      },
      get() {
        return write?.get?.call(this) as string;
      },
    });
    bindFilterBar(root);
    expect(seen[0]).toBe(true);
    expect(root.hidden).toBe(false);
  });

  it('reads the rows again at each press, so rows that the table adds later are filtered', () => {
    const { root, buttons, status } = page();
    bindFilterBar(root);
    const body = document.querySelector('#orders tbody');
    const late = document.createElement('tr');
    late.dataset.values = 'Fail';
    body?.append(late);
    buttons[2]?.click();
    expect(late.hidden).toBe(false);
    expect(status.textContent).toBe('2 of 4 orders');
  });

  it('puts the first chip back and clears the count after cleanup', () => {
    const { root, buttons, status } = page();
    const stop = bindFilterBar(root);
    buttons[2]?.click();
    stop();
    expect(buttons.map((b) => b.getAttribute('aria-pressed'))).toEqual(['true', 'false', 'false']);
    expect(status.textContent).toBe('');
  });

  it('W23-1 names the caption of its table in the count, so 2 FilterBars read differently', () => {
    const first = filterBar('orders');
    const second = filterBar('others');
    for (const bar of [first, second])
      bar.root.dataset.count = '{shown} of {total} rows in {caption}';
    document.body.append(
      first.root,
      table('orders', ['Pass', 'Fail'], '  Each order  '),
      second.root,
      table('others', ['Fail'], 'Each refund'),
    );
    bindFilterBars(document);
    expect(first.status.textContent).toBe('2 of 2 rows in Each order');
    expect(second.status.textContent).toBe('1 of 1 rows in Each refund');
    first.buttons[2]?.click();
    expect(first.status.textContent).toBe('1 of 2 rows in Each order');
  });

  it('W23-1 names a table with no caption by its aria-label, else by its id', () => {
    const labelled = filterBar('orders');
    const bare = filterBar('refunds');
    for (const bar of [labelled, bare])
      bar.root.dataset.count = '{shown} of {total} rows in {caption}';
    const orders = table('orders', ['Pass']);
    orders.setAttribute('aria-label', 'Orders');
    document.body.append(labelled.root, orders, bare.root, table('refunds', ['Fail']));
    bindFilterBars(document);
    expect(labelled.status.textContent).toBe('1 of 1 rows in Orders');
    expect(bare.status.textContent).toBe('1 of 1 rows in refunds');
  });

  it('W23-1 reads the caption again at each press, and keeps a $ in it as text', () => {
    const { root, buttons, status } = filterBar('orders');
    root.dataset.count = '{shown} of {total} rows in {caption}';
    const orders = table('orders', ['Pass', 'Fail'], 'Orders');
    document.body.append(root, orders);
    bindFilterBar(root);
    orders.caption!.textContent = "Orders in $& and $'";
    buttons[2]?.click();
    expect(status.textContent).toBe("1 of 2 rows in Orders in $& and $'");
  });

  it('binds each FilterBar of a page', () => {
    const first = page();
    const second = filterBar('others');
    const others = table('others', ['Fail', 'Pass']);
    document.body.append(second.root, others);
    const stop = bindFilterBars(document);
    expect([first.root.hidden, second.root.hidden]).toEqual([false, false]);
    second.buttons[2]?.click();
    expect(shown([...others.querySelectorAll<HTMLElement>('tbody tr')])).toBe(1);
    expect(shown(first.rows)).toBe(3);
    stop();
    expect([first.root.hidden, second.root.hidden]).toEqual([true, true]);
  });
});

describe('W22-5 filter values of a DataTable row', () => {
  it('splits each cell on spaces, drops the empty parts and joins with one space', () => {
    expect(filterValues(['Pass', ' late  early ', ''])).toBe('Pass late early');
    expect(filterValues([])).toBe('');
  });
});
