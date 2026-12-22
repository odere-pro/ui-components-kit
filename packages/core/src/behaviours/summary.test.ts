import { afterEach, describe, expect, it } from 'vitest';
import { bindSummaries, bindSummary } from './summary.ts';

const button = (expanded: string): HTMLButtonElement => {
  const node = document.createElement('button');
  node.setAttribute('aria-expanded', expanded);
  node.dataset.uiSummary = '';
  document.body.append(node);
  return node;
};

const stops: Array<() => void> = [];

const listen = (): Array<{ open: boolean }> => {
  const seen: Array<{ open: boolean }> = [];
  const onToggle = (event: Event) => seen.push((event as CustomEvent<{ open: boolean }>).detail);
  document.addEventListener('summary-toggle', onToggle);
  stops.push(() => document.removeEventListener('summary-toggle', onToggle));
  return seen;
};

describe('W24-6 summary: a WorkSummary click sends summary-toggle with the next open value', () => {
  afterEach(() => {
    stops.splice(0).forEach((stop) => stop());
    document.body.replaceChildren();
  });

  it('sends summary-toggle with open true from a closed line, and it bubbles to the page', () => {
    const seen = listen();
    bindSummary(button('false'));
    document.querySelector('button')?.click();
    expect(seen).toEqual([{ open: true }]);
  });

  it('sends summary-toggle with open false from an open line', () => {
    const seen = listen();
    const node = button('true');
    bindSummary(node);
    node.click();
    expect(seen.at(-1)).toEqual({ open: false });
  });

  it('sends no event named toggle, the name of the native details event', () => {
    const native: Event[] = [];
    const onNative = (event: Event) => native.push(event);
    document.addEventListener('toggle', onNative);
    stops.push(() => document.removeEventListener('toggle', onNative));
    const node = button('false');
    bindSummary(node);
    node.click();
    expect(native).toEqual([]);
  });

  it('never changes aria-expanded itself: the page owns open', () => {
    const node = button('false');
    bindSummary(node);
    node.click();
    expect(node.getAttribute('aria-expanded')).toBe('false');
  });

  it('binds each line under the root once, and the cleanup stops the events', () => {
    const seen = listen();
    const first = button('false');
    button('true');
    const stop = bindSummaries(document);
    expect(bindSummaries(document)()).toBeUndefined();
    first.click();
    expect(seen).toHaveLength(1);
    stop();
    first.click();
    expect(seen).toHaveLength(1);
  });
});
