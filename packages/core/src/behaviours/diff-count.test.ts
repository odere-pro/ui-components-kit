import { afterEach, describe, expect, it, vi } from 'vitest';
import { bindInlineDiff, countText } from './diff-decisions.ts';

const COUNT = '{reviewed} of {total} parts reviewed';

const hunk = (id: string, decision = ''): string => `
  <div data-ui-hunk data-id="${id}" tabindex="-1"${decision && ` data-decision="${decision}"`}>
    <div data-ui-actions hidden>
      <button type="button" data-value="accept">Accept</button>
      <button type="button" data-value="reject">Reject</button>
      <button type="button" data-value="undo">Undo</button>
    </div>
  </div>`;

const mount = (hunks: string[], attributes = `data-count="${COUNT}"`): HTMLElement => {
  document.body.innerHTML = `
    <div data-ui-inline-diff data-accepted="Accepted" data-rejected="Rejected"
      data-all-accepted="All changes accepted" data-undone="Undone" ${attributes}>
      ${hunks.join('')}
      <span data-ui-count></span>
      <button type="button" data-value="acceptAll">Accept all</button>
      <p role="status" data-ui-status></p>
    </div>`;
  return document.querySelector<HTMLElement>('[data-ui-inline-diff]') as HTMLElement;
};

const count = (root: Element) => root.querySelector('[data-ui-count]')?.textContent;
const status = (root: Element) => root.querySelector('[data-ui-status]')?.textContent;
const says = (root: Element, text: string) => vi.waitFor(() => expect(status(root)).toBe(text));
const press = (root: Element, id: string, action: string) =>
  root.querySelector<HTMLElement>(`[data-id="${id}"] [data-value="${action}"]`)?.click();

afterEach(() => document.body.replaceChildren());

describe('IDB-10 the count of the reviewed parts', () => {
  it('puts the 2 numbers in the text', () => {
    expect(countText(COUNT, 2, 3)).toBe('2 of 3 parts reviewed');
    expect(countText('{total}: {reviewed}', 0, 1)).toBe('1: 0');
  });

  it('follows each decision and each Undo, and the status region reads it once', async () => {
    const root = mount([hunk('h1'), hunk('h2', 'rejected'), hunk('h3')]);
    bindInlineDiff(root);
    expect(count(root)).toBe('1 of 3 parts reviewed');
    expect(status(root)).toBe('');
    press(root, 'h1', 'accept');
    expect(count(root)).toBe('2 of 3 parts reviewed');
    await says(root, 'Accepted. 2 of 3 parts reviewed');
    press(root, 'h1', 'undo');
    expect(count(root)).toBe('1 of 3 parts reviewed');
    await says(root, 'Undone. 1 of 3 parts reviewed');
    root.querySelector<HTMLElement>('[data-value="acceptAll"]')?.click();
    expect(count(root)).toBe('3 of 3 parts reviewed');
    await says(root, 'All changes accepted. 3 of 3 parts reviewed');
    expect(root.querySelector('[data-ui-count]')?.closest('[role="status"], [aria-live]')).toBe(
      null,
    );
  });

  it('adds the parts that the user reviewed before', () => {
    const root = mount([hunk('h1')], `data-count="${COUNT}" data-reviewed-before="2"`);
    bindInlineDiff(root);
    expect(count(root)).toBe('2 of 3 parts reviewed');
    press(root, 'h1', 'reject');
    expect(count(root)).toBe('3 of 3 parts reviewed');
  });

  it('follows a hunk that the page adds, and changes nothing when the text is the same', async () => {
    const root = mount([hunk('h1')]);
    bindInlineDiff(root);
    const first = root.querySelector('[data-ui-count]')?.firstChild;
    root.append(document.createElement('i'));
    await Promise.resolve();
    expect(root.querySelector('[data-ui-count]')?.firstChild).toBe(first);
    root.insertAdjacentHTML('afterbegin', hunk('h2'));
    await vi.waitFor(() => expect(count(root)).toBe('0 of 2 parts reviewed'));
  });

  it('keeps the message of a decision when the page gives no count', async () => {
    const root = mount([hunk('h1')], '');
    bindInlineDiff(root);
    press(root, 'h1', 'accept');
    expect(count(root)).toBe('');
    await says(root, 'Accepted');
  });
});
