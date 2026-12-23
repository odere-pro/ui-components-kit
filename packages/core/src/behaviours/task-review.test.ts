import { afterEach, describe, expect, it } from 'vitest';
import { bindTaskCard, bindTaskCards } from './task-review.ts';

const mount = (): HTMLElement => {
  document.body.innerHTML = `
    <article data-ui-task-card>
      <header><h3 id="t1">Count only the open orders</h3></header>
      <button type="button" data-value="review" aria-describedby="t1" hidden>Open the review</button>
    </article>`;
  return document.querySelector<HTMLElement>('[data-ui-task-card]') as HTMLElement;
};

const button = (root: HTMLElement) =>
  root.querySelector<HTMLButtonElement>('[data-value="review"]') as HTMLButtonElement;

afterEach(() => {
  document.body.replaceChildren();
});

describe('TCB-1 the review button shows only when the behaviour binds', () => {
  it('shows the button on bind and hides it again on cleanup', () => {
    const root = mount();
    expect(button(root).hidden).toBe(true);
    const stop = bindTaskCard(root);
    expect(button(root).hidden).toBe(false);
    stop();
    expect(button(root).hidden).toBe(true);
  });
});

describe('TCB-2 the review button sends review', () => {
  it('sends one bubbling review event and keeps the focus on the button', () => {
    const root = mount();
    bindTaskCard(root);
    const seen: Event[] = [];
    document.body.addEventListener('review', (event) => seen.push(event));
    button(root).focus();
    button(root).click();
    expect(seen).toHaveLength(1);
    expect(seen[0]?.target).toBe(root);
    expect(seen[0]?.bubbles).toBe(true);
    expect(document.activeElement).toBe(button(root));
  });

  it('refuses a held Enter or Space, so no second review is sent', () => {
    const root = mount();
    bindTaskCard(root);
    let count = 0;
    root.addEventListener('review', () => (count += 1));
    for (const key of ['Enter', ' ']) {
      const held = new KeyboardEvent('keydown', {
        key,
        repeat: true,
        bubbles: true,
        cancelable: true,
      });
      button(root).dispatchEvent(held);
      expect(held.defaultPrevented).toBe(true);
    }
    expect(count).toBe(0);
    const first = new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true });
    button(root).dispatchEvent(first);
    expect(first.defaultPrevented).toBe(false);
  });
});

describe('TCB-3 bindTaskCards binds each card once', () => {
  it('sends one event for one click after 2 binds', () => {
    const root = mount();
    bindTaskCards(document);
    bindTaskCards(document);
    let count = 0;
    root.addEventListener('review', () => (count += 1));
    button(root).click();
    expect(count).toBe(1);
  });
});

describe('TCB-4 the cleanup of bindTaskCards', () => {
  it('hides the button, removes the bind mark, and a new bind sends one event', () => {
    const root = mount();
    const stop = bindTaskCards(document);
    stop();
    expect(button(root).hidden).toBe(true);
    expect(root.dataset.uiBound).toBeUndefined();
    bindTaskCards(document);
    let count = 0;
    root.addEventListener('review', () => (count += 1));
    button(root).click();
    expect(count).toBe(1);
  });

  it('does not mark a card with no review button as bound', () => {
    document.body.innerHTML = '<article data-ui-task-card><h3>A task</h3></article>';
    const root = document.querySelector<HTMLElement>('[data-ui-task-card]') as HTMLElement;
    bindTaskCards(document);
    expect(root.dataset.uiBound).toBeUndefined();
  });
});
