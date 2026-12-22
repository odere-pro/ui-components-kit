import { afterEach, describe, expect, it } from 'vitest';
import { bindEmptyState } from '../empty-start.ts';
import { bindErrorNote } from '../error-retry.ts';

const cases = [
  {
    name: 'EmptyState',
    event: 'start',
    bind: bindEmptyState,
    html: '<div id="part"><button data-value="start" hidden>Start a run</button></div>',
  },
  {
    name: 'ErrorNote',
    event: 'retry',
    bind: bindErrorNote,
    html: '<div id="part"><div data-part="body"><button data-value="retry" hidden>Run again</button></div></div>',
  },
];

const mount = (html: string) => {
  document.body.innerHTML = html;
  const root = document.getElementById('part') as HTMLElement;
  return { root, button: root.querySelector('button') as HTMLButtonElement };
};

afterEach(() => document.body.replaceChildren());

describe.each(cases)('JS-1 the one button of the $name', ({ event, bind, html }) => {
  it('shows only while the behaviour binds, and sends 1 event that bubbles', () => {
    const { root, button } = mount(html);
    const seen: Event[] = [];
    document.body.addEventListener(event, (sent) => seen.push(sent));
    const stop = bind(root);
    expect(button.hidden).toBe(false);
    button.click();
    expect(seen.map(({ target }) => target)).toEqual([root]);
    stop();
    expect(button.hidden).toBe(true);
    button.click();
    expect(seen).toHaveLength(1);
  });

  it('does not repeat the action while the user holds Enter', () => {
    const { root, button } = mount(html);
    bind(root);
    const held = new KeyboardEvent('keydown', { key: 'Enter', repeat: true, cancelable: true });
    button.dispatchEvent(held);
    expect(held.defaultPrevented).toBe(true);
  });

  it('binds nothing when the part has no button', () => {
    const { root, button } = mount(html);
    button.remove();
    bind(root);
    expect(root.dataset.uiBound).toBeUndefined();
  });
});
