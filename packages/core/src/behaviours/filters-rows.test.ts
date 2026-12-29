import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { bindFilterBar } from './filters.ts';
import { bindTableNotes } from './row-notes.ts';

const HTML = `
  <div data-ui-filter-bar data-table="orders" data-count="{shown} of {total}" hidden>
    <div role="group">
      <button data-value="" aria-pressed="true">All</button>
      <button data-value="sent" aria-pressed="false">Sent</button>
    </div>
    <p role="status"></p>
  </div>
  <input id="find" />
  <a id="link" href="#order-1">Order 1</a>
  <table id="orders">
    <tbody data-closed-label="Details closed" data-open-label="Details open">
      <tr id="order-1" data-values="waiting"><th>1042</th><td><b id="place">Lund</b></td></tr>
      <tr id="note-1" data-part="detail-row"><td><i id="in-note">Late</i><table><tbody><tr><td>x</td></tr></tbody></table></td></tr>
      <tr id="order-2" data-values="sent"><th>1041</th><td>Umeå</td></tr>
      <tr id="note-2" data-part="detail-row"><td>Sent</td></tr>
      <tr id="order-3" data-values="waiting"><th>1040</th><td>Kiruna</td></tr>
    </tbody>
  </table>`;

const get = (id: string): HTMLElement => {
  const element = document.getElementById(id);
  if (!element) throw new Error(`no ${id}`);
  return element;
};
const bar = () => document.querySelector<HTMLElement>('[data-ui-filter-bar]')!;
const count = () => bar().querySelector('[role="status"]')?.textContent;
const chips = () => [...bar().querySelectorAll<HTMLElement>('button')];
const pressed = () =>
  chips().find((chip) => chip.getAttribute('aria-pressed') === 'true')?.textContent;
const changed = () => new Promise((done) => setTimeout(done));

const goTo = (hash: string) => {
  window.history.replaceState(null, '', hash);
  window.dispatchEvent(new HashChangeEvent('hashchange'));
};

const stops: (() => void)[] = [];
const scrolled = vi.fn();

beforeEach(() => {
  document.body.innerHTML = HTML;
  scrolled.mockClear();
  Element.prototype.scrollIntoView = function (this: Element) {
    scrolled(this.id);
  };
});

afterEach(() => {
  stops.splice(0).forEach((stop) => stop());
  window.history.replaceState(null, '', window.location.pathname);
});

const bind = () => {
  stops.push(bindTableNotes(get('orders')), bindFilterBar(bar()));
};

describe('Table Q-21 a FilterBar above rows with notes', () => {
  it('counts the rows, and not the notes or a table in a note', () => {
    bind();
    expect(count()).toBe('3 of 3');
    chips()[1]?.click();
    expect(count()).toBe('1 of 3');
    expect(get('order-2').hidden).toBe(false);
  });

  it('hides the note with its row, and closes it', async () => {
    bind();
    get('order-1').click();
    expect(get('note-1').dataset.open).toBe('');
    chips()[1]?.click();
    await changed();
    expect(get('note-1').hidden).toBe(true);
    expect(get('note-2').hidden).toBe(false);
    chips()[0]?.click();
    await changed();
    expect(get('note-1').hidden).toBe(false);
    expect(get('note-1').dataset.open).toBeUndefined();
  });

  it('shows each note again after the cleanup', () => {
    bind();
    chips()[1]?.click();
    stops.splice(0).forEach((stop) => stop());
    expect(get('note-1').hidden).toBe(false);
  });

  it('does not search the hidden text of the state of a note', () => {
    bar().dataset.searchField = 'find';
    bind();
    const find = get('find') as HTMLInputElement;
    find.value = 'details';
    find.dispatchEvent(new Event('input', { bubbles: true }));
    expect(count()).toBe('0 of 3');
    find.value = '1042';
    find.dispatchEvent(new Event('input', { bubbles: true }));
    expect(count()).toBe('1 of 3');
  });
});

describe('FilterBar Q-6 an address goes to a row that a chip hides', () => {
  it.each(['order-1', 'place', 'in-note'])('shows each row and scrolls to #%s', (id) => {
    bind();
    chips()[1]?.click();
    goTo(`#${id}`);
    expect(pressed()).toBe('All');
    expect(count()).toBe('3 of 3');
    expect(get('order-1').hidden).toBe(false);
    expect(scrolled).toHaveBeenCalledTimes(1);
    expect(scrolled).toHaveBeenCalledWith(id);
  });

  it('opens the note of that row too', () => {
    bind();
    chips()[1]?.click();
    goTo('#order-1');
    expect(get('note-1').dataset.open).toBe('');
  });

  it('keeps the chip and the place when the row shows, or when the address is no row', () => {
    bind();
    chips()[1]?.click();
    goTo('#order-2');
    goTo('#find');
    goTo('#nothing');
    expect(pressed()).toBe('Sent');
    expect(scrolled).not.toHaveBeenCalled();
  });

  it('follows a link to the address that the page already has', () => {
    window.history.replaceState(null, '', '#order-1');
    bind();
    chips()[1]?.click();
    get('link').click();
    expect(pressed()).toBe('All');
    expect(get('order-1').hidden).toBe(false);
  });

  it('leaves a link alone that a script stops or that goes to another page', () => {
    bind();
    chips()[1]?.click();
    const stop = (event: Event) => event.preventDefault();
    get('link').addEventListener('click', stop);
    get('link').click();
    get('link').removeEventListener('click', stop);
    get('link').setAttribute('href', '/other#order-1');
    get('link').click();
    expect(pressed()).toBe('Sent');
  });

  it('shows the row of the address when the page loads', () => {
    window.history.replaceState(null, '', '#order-1');
    bind();
    expect(pressed()).toBe('All');
    expect(get('order-1').hidden).toBe(false);
    expect(count()).toBe('3 of 3');
  });

  it('stops after the cleanup', () => {
    bind();
    chips()[1]?.click();
    stops.splice(0).forEach((stop) => stop());
    goTo('#order-1');
    expect(scrolled).not.toHaveBeenCalled();
  });
});
