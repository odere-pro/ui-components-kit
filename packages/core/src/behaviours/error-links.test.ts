import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { bindErrorSummaries, focusSummary, showErrors } from './error-links.ts';

const SUMMARY = `<div data-ui-error-summary role="group" tabindex="-1" hidden>
  <p data-part="title"><svg></svg><span>Error</span></p><ul data-part="list" role="list"></ul></div>`;

const FIELDS = `
  <div class="ui-field" data-part="root" id="place"><input data-part="control" name="store"></div>
  <fieldset class="ui-option-group"><input type="radio" name="size" value="s"><input type="radio" name="size" value="m" checked></fieldset>
  <fieldset class="ui-checkbox-group"><input type="checkbox" name="days[]" value="1"><input type="checkbox" name="days[]" value="2"></fieldset>
  <div class="ui-multi-select" data-part="root"><button type="button" data-part="control">2</button>
    <label data-part="root"><input type="checkbox" name="readers" data-part="control"></label></div>
  <input type="hidden" name="token"><button>Send</button>`;

const one = (name: string) => ({
  label: 'Error: 1 field needs a change',
  errors: [{ name, text: `The text of ${name}` }],
});

const find = <T extends HTMLElement>(selector: string) => document.querySelector(selector) as T;
const summary = () => find('[data-ui-error-summary]');
const send = () => find('form').dispatchEvent(new Event('submit', { cancelable: true }));
const later = () => new Promise((done) => setTimeout(done, 5));

let stop = () => undefined as void;
beforeEach(() => {
  document.body.innerHTML = `<form>${SUMMARY}${FIELDS}</form><input name="store" id="other">`;
  stop = bindErrorSummaries(document);
});
afterEach(() => {
  stop();
  document.body.replaceChildren();
  vi.restoreAllMocks();
});

describe('ErrorSummary: the list of the errors', () => {
  it('shows the count and 1 link for each error, and writes markup as text', () => {
    showErrors(summary(), {
      label: 'Error: 2 fields need a change',
      errors: [
        { name: 'store', text: 'Name: Use <b>1</b> word.' },
        { name: 'size', text: 'Size: Choose 1.' },
      ],
    });
    expect(summary().hidden).toBe(false);
    expect(find('[data-part="title"]').textContent).toBe('Error: 2 fields need a change');
    const links = [...summary().querySelectorAll('li > a.ui-link')];
    expect(links.map((link) => link.textContent)).toEqual([
      'Name: Use <b>1</b> word.',
      'Size: Choose 1.',
    ]);
    expect(summary().querySelector('b')).toBeNull();
  });

  it('keeps a link that has the focus when the errors change', () => {
    const errors = [
      { name: 'store', text: 'Name: Give a name.' },
      { name: 'size', text: 'Size: Choose 1.' },
    ];
    showErrors(summary(), { label: 'Error', errors });
    const first = find<HTMLAnchorElement>('li > a');
    first.focus();
    showErrors(summary(), { label: 'Error', errors: errors.slice(1) });
    expect(document.activeElement).toBe(first);
    const links = [...summary().querySelectorAll('li > a.ui-link')];
    expect(links.map((link) => [link.getAttribute('href'), link.textContent])).toEqual([
      ['#size', 'Size: Choose 1.'],
    ]);
  });

  it('is not there with 0 errors', () => {
    showErrors(summary(), one('store'));
    showErrors(summary(), { label: 'Error', errors: [] });
    expect(summary().hidden).toBe(true);
    expect(summary().querySelectorAll('li')).toHaveLength(0);
  });
});

describe('ErrorSummary: a link goes to its field', () => {
  it.each([
    ['store', '.ui-field > input'],
    ['size', '[value="m"]'],
    ['days[]', '.ui-checkbox-group > input'],
    ['readers', '.ui-multi-select > button'],
    ['place', '.ui-field > input'],
  ])('%s: gives the focus to its control', (name, selector) => {
    showErrors(summary(), one(name));
    const event = new MouseEvent('click', { bubbles: true, cancelable: true });
    summary().querySelector('a')?.dispatchEvent(event);
    expect(document.activeElement).toBe(find(selector));
    expect(event.defaultPrevented).toBe(true);
  });

  it('shows the whole part, with its label', () => {
    const seen: Element[] = [];
    vi.spyOn(Element.prototype, 'scrollIntoView').mockImplementation(function (this: Element) {
      seen.push(this);
    });
    showErrors(summary(), one('days[]'));
    summary().querySelector('a')?.click();
    expect(seen).toEqual([find('.ui-checkbox-group')]);
  });

  it.each(['token', 'nothing'])('%s: leaves the link to the browser', (name) => {
    showErrors(summary(), one(name));
    const event = new MouseEvent('click', { bubbles: true, cancelable: true });
    summary().querySelector('a')?.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(false);
  });
});

describe('ErrorSummary: the focus after a send with errors', () => {
  it('goes to the summary', async () => {
    send();
    showErrors(summary(), one('store'));
    await later();
    expect(document.activeElement).toBe(summary());
  });

  it('goes to the summary again after a second send with the same errors', async () => {
    showErrors(summary(), one('store'));
    await later();
    find('.ui-field > input').focus();
    send();
    await later();
    expect(document.activeElement).toBe(summary());
  });

  it('waits for an answer of the server', async () => {
    send();
    await later();
    expect(document.activeElement).not.toBe(summary());
    showErrors(summary(), one('store'));
    await later();
    expect(document.activeElement).toBe(summary());
  });

  it('stays in the field when the user writes and the errors change', async () => {
    send();
    await later();
    const input = find('.ui-field > input');
    input.focus();
    input.dispatchEvent(new Event('input', { bubbles: true }));
    showErrors(summary(), one('store'));
    await later();
    expect(document.activeElement).toBe(input);
  });

  it('stays where the user went before a late answer', async () => {
    send();
    await later();
    find('#other').focus();
    showErrors(summary(), one('store'));
    await later();
    expect(document.activeElement).toBe(find('#other'));
  });

  it('waits for the new errors when the page takes the old ones away at the send', async () => {
    showErrors(summary(), one('store'));
    await later();
    send();
    showErrors(summary(), { label: 'Error', errors: [] });
    await later();
    expect(document.activeElement).not.toBe(summary());
    showErrors(summary(), one('size'));
    await later();
    expect(document.activeElement).toBe(summary());
  });

  it('does not move with no send, or for another form', async () => {
    showErrors(summary(), one('store'));
    const other = document.body.appendChild(document.createElement('form'));
    other.dispatchEvent(new Event('submit', { bubbles: true }));
    await later();
    expect(document.activeElement).toBe(document.body);
  });

  it('moves when the page asks, but not to a hidden summary', () => {
    focusSummary(summary());
    expect(document.activeElement).toBe(document.body);
    showErrors(summary(), one('store'));
    focusSummary(summary());
    expect(document.activeElement).toBe(summary());
  });
});
