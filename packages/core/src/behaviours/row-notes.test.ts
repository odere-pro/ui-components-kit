import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { bindRowNotes, bindTableNotes, isNote } from './row-notes.ts';

const row = (n: number): string => `<tr id="order-${n}">
  <th scope="row"><a href="#top">Order ${n}</a><button>Copy</button><b>Wool</b></th><td>Sent</td></tr>
  <tr data-part="detail-row" id="note-${n}"><td colspan="2">
    <h3>Order ${n}</h3><p>Packed in Uppsala.</p><input><button data-value="dismiss">Close</button>
  </td></tr>`;

const LABELS = 'data-closed-label="Details closed" data-open-label="Details open"';

const page = (labels = LABELS): string => `<div class="ui-table"><table>
  <thead><tr><th scope="col">Order</th><th scope="col">State</th></tr></thead>
  <tbody ${labels}>${row(1)}${row(2)}<tr id="plain"><th scope="row">Order 3</th><td>New</td></tr></tbody>
  <tfoot><tr><th scope="row">Total</th><td>3</td></tr></tfoot></table></div>`;

const get = (selector: string): HTMLElement => document.querySelector(selector) as HTMLElement;
const isOpen = (n: number): boolean => get(`#note-${n}`).hasAttribute('data-open');
const stateOf = (n: number): string | null | undefined =>
  get(`#order-${n}`).querySelector('.ui-visually-hidden')?.textContent;
const press = (selector: string): boolean =>
  get(selector).dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
const key = (selector: string, name: string, more: KeyboardEventInit = {}): KeyboardEvent => {
  const event = new KeyboardEvent('keydown', {
    key: name,
    bubbles: true,
    cancelable: true,
    ...more,
  });
  get(selector).dispatchEvent(event);
  return event;
};
const goTo = (hash: string): void => {
  window.history.replaceState(null, '', hash);
  window.dispatchEvent(new Event('hashchange'));
};
const changed = (): Promise<void> => new Promise((done) => setTimeout(done, 0));

let stop: () => void = () => undefined;

const start = (labels?: string): void => {
  document.body.innerHTML = page(labels);
  stop = bindRowNotes(document);
};

beforeEach(() => {
  window.history.replaceState(null, '', window.location.pathname);
});

afterEach(() => {
  stop();
  vi.restoreAllMocks();
  document.body.replaceChildren();
});

describe('Table Q-21 a row with a note is a control', () => {
  it('gives each row with a note a tab stop, a chevron and the word of its state', () => {
    start();
    for (const n of [1, 2]) {
      expect(get(`#order-${n}`).tabIndex).toBe(0);
      const first = get(`#order-${n} > th`).firstElementChild;
      expect(first?.tagName.toLowerCase()).toBe('svg');
      expect(first?.getAttribute('aria-hidden')).toBe('true');
      expect(stateOf(n)).toBe('Details closed');
      expect(isOpen(n)).toBe(false);
    }
  });

  it('gives no role and no aria-expanded to a row', () => {
    start();
    press('#order-1 td');
    expect(document.querySelector('tr[role], tr[aria-expanded]')).toBeNull();
  });

  it('changes no row without a note, no total row and no header row', () => {
    start();
    for (const part of ['#plain', 'tfoot tr', 'thead tr', '#note-1'])
      expect(get(part).hasAttribute('tabindex'), part).toBe(false);
    press('#plain td');
    press('tfoot td');
    expect([isOpen(1), isOpen(2)]).toEqual([false, false]);
  });

  it.each([
    ['no text', ''],
    ['no text for open', 'data-closed-label="Details closed"'],
    ['an empty text for closed', 'data-closed-label=" " data-open-label="Details open"'],
  ])('changes nothing in a table with %s', (_, labels) => {
    document.body.innerHTML = page(labels);
    const before = document.body.innerHTML;
    stop = bindRowNotes(document);
    press('#order-1 td');
    expect(document.body.innerHTML).toBe(before);
  });
});

describe('Table Q-21 a press, Enter and Space open and close a note', () => {
  it('opens the note with a press, and closes it with a second press', () => {
    start();
    press('#order-1 td');
    expect([isOpen(1), stateOf(1)]).toEqual([true, 'Details open']);
    press('#order-1 b');
    expect([isOpen(1), stateOf(1)]).toEqual([false, 'Details closed']);
  });

  it('says the new state after a press, a key and a second press', async () => {
    start();
    const said = async (): Promise<string | null> => {
      await vi.waitFor(() => expect(get('[role="status"]').textContent).not.toBe(''));
      return get('[role="status"]').textContent;
    };
    expect(get('[role="status"]').textContent).toBe('');
    press('#order-1');
    expect(await said()).toBe('Details open');
    press('#order-1');
    expect(await said()).toBe('Details closed');
    key('#order-2', 'Enter');
    expect(await said()).toBe('Details open');
  });

  it('has 1 note open at a time', () => {
    start();
    press('#order-1 td');
    press('#order-2 td');
    expect([isOpen(1), isOpen(2)]).toEqual([false, true]);
    expect([stateOf(1), stateOf(2)]).toEqual(['Details closed', 'Details open']);
  });

  it.each(['Enter', ' '])('does the same with the key "%s", and stops the scroll', (name) => {
    start();
    get('#order-1').focus();
    expect(key('#order-1', name).defaultPrevented).toBe(true);
    expect(isOpen(1)).toBe(true);
    expect(document.activeElement).toBe(get('#order-1'));
    key('#order-1', name);
    expect(isOpen(1)).toBe(false);
  });

  it('does not repeat a held key, and leaves a key with a modifier to the page', () => {
    start();
    expect(key('#order-1', ' ', { repeat: true }).defaultPrevented).toBe(true);
    expect(key('#order-1', 'Enter', { metaKey: true }).defaultPrevented).toBe(false);
    expect(isOpen(1)).toBe(false);
  });

  it('does nothing for a press or a key on a Link or a Button in the row', () => {
    start();
    press('#order-1 a');
    press('#order-1 button');
    expect(key('#order-1 a', 'Enter').defaultPrevented).toBe(false);
    expect(isOpen(1)).toBe(false);
  });

  it('does nothing for a press that another part used', () => {
    start();
    get('#order-1 td').addEventListener('click', (event) => event.preventDefault());
    press('#order-1 td');
    expect(isOpen(1)).toBe(false);
  });

  it('does nothing for a press that ends a selection in the row, and only there', () => {
    start();
    const inRow = vi.fn(() => true);
    vi.spyOn(document, 'getSelection').mockReturnValue({
      isCollapsed: false,
      toString: () => 'Sent',
      containsNode: inRow,
    } as unknown as Selection);
    press('#order-1 td');
    expect(isOpen(1)).toBe(false);
    inRow.mockReturnValue(false);
    press('#order-1 td');
    expect(isOpen(1)).toBe(true);
  });
});

describe('Table Q-21 a note closes and gives the focus back', () => {
  it('closes with Escape in the note', () => {
    start();
    press('#order-1 td');
    get('#note-1 input').focus();
    expect(key('#note-1 input', 'Escape').defaultPrevented).toBe(true);
    expect(isOpen(1)).toBe(false);
    expect(document.activeElement).toBe(get('#order-1'));
  });

  it('leaves an Escape that a part in the note used', () => {
    start();
    press('#order-1 td');
    get('#note-1 input').addEventListener('keydown', (event) => event.preventDefault());
    key('#note-1 input', 'Escape');
    expect(isOpen(1)).toBe(true);
  });

  it('closes with the close Button', () => {
    start();
    press('#order-1 td');
    press('#note-1 [data-value="dismiss"]');
    expect(isOpen(1)).toBe(false);
    expect(document.activeElement).toBe(get('#order-1'));
  });

  it('stays open for a press on its content', () => {
    start();
    press('#order-1 td');
    press('#note-1 p');
    expect(isOpen(1)).toBe(true);
  });

  it('closes when a filter hides its row', async () => {
    start();
    press('#order-1 td');
    get('#order-1').hidden = true;
    await changed();
    expect(isOpen(1)).toBe(false);
    get('#order-1').hidden = false;
    await changed();
    expect([isOpen(1), stateOf(1)]).toEqual([false, 'Details closed']);
  });
});

describe('Table Q-21 an address opens the note of its row', () => {
  it('opens the note when the page loads', () => {
    window.history.replaceState(null, '', '#order-2');
    start();
    expect([isOpen(1), isOpen(2)]).toEqual([false, true]);
    expect(stateOf(2)).toBe('Details open');
  });

  it('opens the note when the address changes', () => {
    start();
    press('#order-1 td');
    goTo('#order-2');
    expect([isOpen(1), isOpen(2)]).toEqual([false, true]);
  });

  it('opens the note of a hidden row when a filter then shows the row', async () => {
    start();
    get('#order-2').hidden = true;
    await changed();
    goTo('#order-2');
    await changed();
    expect(isOpen(2)).toBe(false);
    get('#order-2').hidden = false;
    await changed();
    expect([isOpen(1), isOpen(2)]).toEqual([false, true]);
    press('#order-2 td');
    get('#order-2').hidden = true;
    await changed();
    get('#order-2').hidden = false;
    await changed();
    expect(isOpen(2)).toBe(false);
  });

  it('opens no note of a hidden row after the user goes to another address', async () => {
    start();
    get('#order-2').hidden = true;
    await changed();
    goTo('#order-2');
    await changed();
    goTo('#plain');
    await changed();
    get('#order-2').hidden = false;
    await changed();
    expect(isOpen(2)).toBe(false);
  });

  it('opens no note for another address or for a hidden row', () => {
    start();
    press('#order-1 td');
    goTo('#plain');
    get('#order-2').hidden = true;
    goTo('#order-2');
    expect([isOpen(1), isOpen(2)]).toEqual([true, false]);
  });
});

describe('Table Q-21 the notes follow the rows of the page', () => {
  it('binds a row that the page adds later', async () => {
    start();
    for (const id of ['#order-2', '#note-2']) {
      const added = get(id).cloneNode(true) as HTMLElement;
      added.id = added.id.replace('2', '4');
      added.querySelectorAll('svg, .ui-visually-hidden').forEach((sign) => sign.remove());
      get('tbody').append(added);
    }
    await changed();
    press('#order-4 td');
    expect([isOpen(4), stateOf(4)]).toEqual([true, 'Details open']);
  });

  it('puts the chevron and the state back after a new text of the cell', async () => {
    start();
    press('#order-1 td');
    get('#order-1 > th').textContent = 'Order 1, changed';
    await changed();
    expect(get('#order-1 > th').firstElementChild?.tagName.toLowerCase()).toBe('svg');
    expect([isOpen(1), stateOf(1)]).toEqual([true, 'Details open']);
  });

  it('takes the signs away from a row that loses its note', async () => {
    start();
    get('#note-1').remove();
    await changed();
    expect(get('#order-1').hasAttribute('tabindex')).toBe(false);
    expect(get('#order-1').querySelector('svg, .ui-visually-hidden')).toBeNull();
  });

  it('follows new texts of the page', async () => {
    start();
    get('tbody').dataset.closedLabel = 'Detaljer stängda';
    await changed();
    expect(stateOf(1)).toBe('Detaljer stängda');
  });

  it('binds a table 1 time, and puts the markup back', () => {
    document.body.innerHTML = page();
    const before = document.body.innerHTML;
    stop = bindRowNotes(document);
    bindTableNotes(get('table'));
    press('#order-1 td');
    expect(isOpen(1)).toBe(true);
    stop();
    expect(document.body.innerHTML).toBe(before);
  });

  it('knows a note from a row', () => {
    start();
    expect([isNote(get('#note-1')), isNote(get('#order-1')), isNote(null)]).toEqual([
      true,
      false,
      false,
    ]);
  });
});
