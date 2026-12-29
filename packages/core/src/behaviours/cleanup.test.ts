import { afterEach, describe, expect, it, vi } from 'vitest';
import { bindAppNav } from './app-nav.ts';
import { bindCheckbox } from './checkbox-state.ts';
import { bindCopy } from './copy.ts';
import { bindEmptyState } from './empty-start.ts';
import { bindErrorSummary } from './error-links.ts';
import { bindErrorNote } from './error-retry.ts';
import { bindDialog } from './dialog.ts';
import { bindFilledLines } from './filled-line.ts';
import { bindFilters } from './filters.ts';
import { bindInlineDiff } from './diff-decisions.ts';
import { bindKbd } from './key-signs.ts';
import { bindLargeFigure } from './large-figure.ts';
import { bindMenu } from './menu.ts';
import { bindModeSwitches, type ModeEnv } from './mode.ts';
import { bindChangePreview } from './preview-decisions.ts';
import { bindPopover } from './popover.ts';
import { watchProgress } from './progress.ts';
import { bindReviewPanel } from './review-flow.ts';
import { bindRowNotes } from './row-notes.ts';
import { bindScrollspy } from './scrollspy.ts';
import { bindStatusBars } from './status-items.ts';
import { bindSummaries } from './summary.ts';
import { bindPager } from './page-choice.ts';
import { bindTabs } from './tab-list.ts';
import { bindTaskCard } from './task-review.ts';
import { bindToast } from './toast.ts';
import { bindTooltip } from './tooltip.ts';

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
  appNav: (root) => {
    root.append(el('button', { 'aria-expanded': 'false', hidden: '' }));
    return bindAppNav(root);
  },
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
  statusItems: (root) => {
    root.innerHTML = '<footer data-ui-status-bar><button data-value="log"></button></footer>';
    return bindStatusBars(root);
  },
  pageChoice: (root) => bindPager(root),
  tabList: (root) => {
    root.innerHTML =
      '<div role="tablist" data-part="row" hidden><div data-part="item"><button role="tab" data-part="tab"></button></div></div>';
    return bindTabs(root);
  },
  taskReview: (root) => {
    root.innerHTML = '<button data-value="review" hidden></button>';
    return bindTaskCard(root);
  },
  previewDecisions: (root) => bindChangePreview(root),
  diffDecisions: (root) => bindInlineDiff(root),
  reviewFlow: (root) => bindReviewPanel(root),
  rowNotes: (root) => {
    root.className = 'ui-table';
    root.innerHTML =
      '<table><tbody data-closed-label="Closed" data-open-label="Open"><tr><th>1</th></tr><tr data-part="detail-row"><td></td></tr></tbody></table>';
    return bindRowNotes(root);
  },
  progress: (root) => {
    root.append(el('div', { 'data-ui-progress': '' }));
    return watchProgress(root, window);
  },
  summary: (root) => {
    root.append(el('button', { 'data-ui-summary': '' }));
    return bindSummaries(root);
  },
  emptyStart: (root) => {
    root.append(el('button', { 'data-value': 'start' }));
    return bindEmptyState(root);
  },
  errorRetry: (root) => {
    root.innerHTML = '<div data-part="body"><button data-value="retry"></button></div>';
    return bindErrorNote(root);
  },
  errorLinks: (root) => bindErrorSummary(root),
  checkboxState: (root) => {
    root.innerHTML = '<input type="checkbox">';
    return bindCheckbox(root);
  },
  filledLine: (root) => {
    root.innerHTML = '<p data-part="filled"><span></span></p>';
    return bindFilledLines(root);
  },
  dialog: (root) => {
    root.innerHTML =
      '<dialog id="ask"><div data-part="actions"><button data-value="dismiss"></button><button data-value="confirm"></button></div></dialog><button data-ui-dialog-open="ask"></button>';
    return bindDialog(root.querySelector('dialog') as HTMLDialogElement);
  },
  largeFigure: (root) => {
    root.innerHTML =
      '<div data-part="place"></div><button data-part="open"></button><dialog data-part="window"><button data-value="dismiss"></button><div data-part="view"></div></dialog>';
    const stop = bindLargeFigure(root);
    root.querySelector<HTMLElement>('[data-part="open"]')?.click();
    return stop;
  },
  menu: (root) => {
    root.innerHTML = '<button></button><div role="menu"></div>';
    const list = root.querySelector('[role="menu"]') as HTMLElement;
    list.showPopover = () => undefined;
    list.hidePopover = () => undefined;
    const stop = bindMenu(root);
    root.querySelector('button')?.click();
    return stop;
  },
  popover: (root) => {
    root.innerHTML = '<button></button><div data-part="panel" tabindex="-1"></div>';
    const panel = root.querySelector('[data-part="panel"]') as HTMLElement;
    panel.showPopover = () => undefined;
    panel.hidePopover = () => undefined;
    const stop = bindPopover(root);
    root.querySelector('button')?.click();
    document.dispatchEvent(new KeyboardEvent('keyup'));
    return stop;
  },
  tooltip: (root) => {
    root.innerHTML = '<button></button><span role="tooltip" id="hint"></span>';
    const hint = root.querySelector('[role="tooltip"]') as HTMLElement;
    hint.showPopover = () => undefined;
    hint.hidePopover = () => undefined;
    const stop = bindTooltip(root);
    root.dispatchEvent(new PointerEvent('pointerenter'));
    return stop;
  },
  toast: (root) => {
    root.innerHTML =
      '<div role="status">Link copied</div><button data-value="action"></button><button data-value="dismiss"></button>';
    return bindToast(root);
  },
};

describe('C-1 each DOM behaviour takes a root element and returns a cleanup function', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    document.body.replaceChildren();
  });

  it('covers the 26 DOM behaviours', () => {
    expect(Object.keys(binders)).toHaveLength(26);
  });

  it.each(Object.keys(binders))('%s removes each listener that it added', (name) => {
    type Entry = { target: EventTarget; type: string; listener: unknown; signal?: AbortSignal };
    const live: Entry[] = [];
    let added = 0;
    const at = (target: EventTarget, type: string, listener: unknown): number =>
      live.findIndex(
        (entry) => entry.target === target && entry.type === type && entry.listener === listener,
      );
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
        options?: boolean | AddEventListenerOptions,
      ) {
        added += 1;
        const signal = typeof options === 'object' ? options.signal : undefined;
        if (at(this, type, listener) < 0)
          live.push({ target: this, type, listener, ...(signal && { signal }) });
      }),
    );
    [...owners].forEach((owner) =>
      vi.spyOn(owner as EventTarget, 'removeEventListener').mockImplementation(function (
        this: EventTarget,
        type: string,
        listener: EventListenerOrEventListenerObject | null,
      ) {
        const index = at(this, type, listener);
        if (index >= 0) live.splice(index, 1);
      }),
    );
    const root = el('div');
    document.body.append(root);
    const cleanup = binders[name]?.(root);
    expect(typeof cleanup).toBe('function');
    expect(added).toBeGreaterThan(0);
    expect(live.length).toBeGreaterThan(0);
    cleanup?.();
    const left = live.filter(({ signal }) => !signal?.aborted);
    expect(left.map(({ type }) => type)).toEqual([]);
  });

  it('keySigns adds no listener and puts the sets back', () => {
    vi.spyOn(navigator, 'platform', 'get').mockReturnValue('MacIntel');
    const added = vi.spyOn(EventTarget.prototype, 'addEventListener');
    const root = el('span');
    root.innerHTML = '<span data-ui-mac="false"></span><span data-ui-mac="true" hidden></span>';
    const sets = [...root.children] as HTMLElement[];
    const cleanup = bindKbd(root);
    expect(sets.map((set) => set.hidden)).toEqual([true, false]);
    expect(added).not.toHaveBeenCalled();
    cleanup();
    expect(sets.map((set) => set.hidden)).toEqual([false, true]);
  });
});
