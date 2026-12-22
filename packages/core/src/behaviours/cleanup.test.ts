import { afterEach, describe, expect, it, vi } from 'vitest';
import { bindCopy } from './copy.ts';
import { bindCsvTable } from './csv-table.ts';
import { bindFilters } from './filters.ts';
import { bindInlineDiff } from './diff-decisions.ts';
import { bindModeSwitches, type ModeEnv } from './mode.ts';
import { bindChangePreview } from './preview-decisions.ts';
import { watchProgress } from './progress.ts';
import { bindReviewPanel } from './review-flow.ts';
import { bindScrollspy } from './scrollspy.ts';
import { bindSummaries } from './summary.ts';
import { bindTaskCard } from './task-review.ts';

type Binder = (root: HTMLElement) => () => void;

const el = (tag: string, attrs: Record<string, string> = {}): HTMLElement => {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
  return node;
};

const modeEnv = (): ModeEnv => ({
  root: document.documentElement,
  query: new EventTarget() as unknown as ModeEnv['query'],
  storage: undefined,
});

const binders: Record<string, Binder> = {
  mode: (root) => {
    const node = el('span', { 'data-ui-mode': '' });
    node.append(el('button'));
    root.append(node);
    return bindModeSwitches(root, modeEnv());
  },
  copy: (root) => {
    root.innerHTML =
      '<button></button><span data-ui-copy-label></span><span data-ui-copy-live><span></span></span><pre></pre>';
    return bindCopy(root, undefined);
  },
  filters: (root) => {
    root.append(el('button', { 'data-value': 'a' }));
    return bindFilters(root, [el('tr')]);
  },
  scrollspy: (root) => bindScrollspy(root, window),
  taskReview: (root) => {
    root.innerHTML = '<button data-value="review" hidden></button>';
    return bindTaskCard(root);
  },
  previewDecisions: (root) => bindChangePreview(root),
  diffDecisions: (root) => bindInlineDiff(root),
  reviewFlow: (root) => bindReviewPanel(root),
  progress: (root) => {
    root.append(el('div', { 'data-ui-progress': '' }));
    return watchProgress(root, window);
  },
  summary: (root) => {
    root.append(el('button', { 'data-ui-summary': '' }));
    return bindSummaries(root);
  },
  csvTable: (root) => {
    const source = el('pre', { 'data-csv': '' });
    source.textContent = 'a,b\n1,2\n3,4';
    root.append(source);
    return bindCsvTable(root);
  },
};

describe('C-1 each DOM behaviour takes a root element and returns a cleanup function', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    document.body.replaceChildren();
  });

  it('covers the 11 DOM behaviours', () => {
    expect(Object.keys(binders)).toHaveLength(11);
  });

  it.each(Object.keys(binders))('%s removes each listener that it added', (name) => {
    const live = new Map<string, number>();
    const calls = { added: 0, removed: 0 };
    const key = (target: unknown, type: string, listener: unknown): string =>
      `${Object.prototype.toString.call(target)}|${type}|${String(listener)}`;
    const owners = new Set<object>();
    for (const target of [document.createElement('div'), document, window, new EventTarget()]) {
      let proto: object | null = target;
      while (proto && !Object.hasOwn(proto, 'addEventListener'))
        proto = Object.getPrototypeOf(proto);
      if (proto) owners.add(proto);
    }
    [...owners].forEach((owner) =>
      vi.spyOn(owner as EventTarget, 'addEventListener').mockImplementation(function (
        this: EventTarget,
        type: string,
        listener: EventListenerOrEventListenerObject | null,
      ) {
        const k = key(this, type, listener);
        calls.added += 1;
        live.set(k, (live.get(k) ?? 0) + 1);
      }),
    );
    [...owners].forEach((owner) =>
      vi.spyOn(owner as EventTarget, 'removeEventListener').mockImplementation(function (
        this: EventTarget,
        type: string,
        listener: EventListenerOrEventListenerObject | null,
      ) {
        const k = key(this, type, listener);
        calls.removed += 1;
        live.set(k, (live.get(k) ?? 0) - 1);
      }),
    );
    const root = el('div');
    document.body.append(root);
    const cleanup = binders[name]?.(root);
    expect(typeof cleanup).toBe('function');
    expect(calls.added).toBeGreaterThan(0);
    cleanup?.();
    expect(calls.removed).toBe(calls.added);
    expect([...live.values()].every((open) => open === 0)).toBe(true);
  });
});
