import { afterEach, describe, expect, it } from 'vitest';
import { bindInlineDiff, bindInlineDiffs } from './diff-decisions.ts';
import { bindEmptyState, bindEmptyStates } from './empty-start.ts';
import { bindErrorNote, bindErrorNotes } from './error-retry.ts';
import { bindChangePreview, bindChangePreviews } from './preview-decisions.ts';
import { bindReviewPanel, bindReviewPanels } from './review-flow.ts';
import { bindSummaries, bindSummary } from './summary.ts';
import { bindTaskCard, bindTaskCards } from './task-review.ts';

type Case = {
  html: string;
  root: string;
  one: (root: HTMLButtonElement) => () => void;
  all: (scope: ParentNode) => () => void;
  button: string;
  event: string;
};

const cases: Record<string, Case> = {
  InlineDiff: {
    html: `<div data-ui-inline-diff data-accepted="Accepted">
      <div data-ui-hunk data-id="h" tabindex="-1"><span data-ui-word hidden></span>
        <div data-ui-actions hidden>
          <div data-ui-pending><button data-value="accept">Accept</button></div>
          <div data-ui-decided hidden><button data-value="undo">Undo</button></div>
        </div></div>
      <div data-ui-actions hidden><button data-value="acceptAll">Accept all</button></div>
      <p role="status" data-ui-status>Old</p></div>`,
    root: '[data-ui-inline-diff]',
    one: bindInlineDiff,
    all: bindInlineDiffs,
    button: '[data-value="accept"]',
    event: 'accept',
  },
  ChangePreview: {
    html: `<section data-ui-change-preview data-ui-accepted="Applied"><h3 tabindex="-1">T</h3>
      <div data-ui-actions hidden><button data-value="apply">Apply</button></div>
      <p data-ui-word hidden></p><p role="status" data-ui-status>Old</p></section>`,
    root: '[data-ui-change-preview]',
    one: bindChangePreview,
    all: bindChangePreviews,
    button: '[data-value="apply"]',
    event: 'apply',
  },
  ReviewPanel: {
    html: `<section data-ui-review-panel data-ui-closed-label="Committed"><h3 tabindex="-1">T</h3>
      <ul><li><button data-value="a.ts" hidden>a.ts</button><span data-ui-file-text>a.ts</span></li></ul>
      <div data-ui-actions hidden><button data-value="commit">Commit</button></div>
      <p role="status" data-ui-status>Old</p></section>`,
    root: '[data-ui-review-panel]',
    one: bindReviewPanel,
    all: bindReviewPanels,
    button: '[data-value="commit"]',
    event: 'commit',
  },
  TaskCard: {
    html: '<article data-ui-task-card><button data-value="review" hidden>Open</button></article>',
    root: '[data-ui-task-card]',
    one: bindTaskCard,
    all: bindTaskCards,
    button: '[data-value="review"]',
    event: 'review',
  },
  EmptyState: {
    html: '<div data-ui-empty-state><button data-value="start" hidden>Start</button></div>',
    root: '[data-ui-empty-state]',
    one: bindEmptyState,
    all: bindEmptyStates,
    button: '[data-value="start"]',
    event: 'start',
  },
  ErrorNote: {
    html: `<div data-ui-error-note><div data-part="body">
      <button data-value="retry" hidden>Again</button></div></div>`,
    root: '[data-ui-error-note]',
    one: bindErrorNote,
    all: bindErrorNotes,
    button: '[data-value="retry"]',
    event: 'retry',
  },
  WorkSummary: {
    html: '<button data-ui-summary aria-expanded="false">Steps</button>',
    root: '[data-ui-summary]',
    one: bindSummary,
    all: bindSummaries,
    button: '[data-ui-summary]',
    event: 'summaryToggle',
  },
};

const mount = ({ html, root }: Case): HTMLButtonElement[] => {
  document.body.innerHTML = html + html;
  return [...document.querySelectorAll<HTMLButtonElement>(root)];
};

const buttonOf = (root: HTMLElement, { button }: Case): HTMLButtonElement =>
  (root.matches(button) ? root : root.querySelector(button)) as HTMLButtonElement;

const heard = (root: HTMLElement, { event }: Case): (() => number) => {
  let count = 0;
  root.addEventListener(event, () => (count += 1));
  return () => count;
};

const twoFrames = async (): Promise<void> => {
  for (let i = 0; i < 2; i += 1) await new Promise((done) => requestAnimationFrame(done));
};

afterEach(() => document.body.replaceChildren());

describe.each(Object.entries(cases))('the behaviour of the %s on its roots', (_, part) => {
  it('M-19 binds each of 2 roots on 1 page', () => {
    const roots = mount(part);
    const counts = roots.map((root) => heard(root, part));
    part.all(document);
    for (const root of roots) {
      expect(buttonOf(root, part).closest('[hidden]')).toBeNull();
      buttonOf(root, part).click();
    }
    expect(counts.map((count) => count())).toEqual([1, 1]);
  });

  it('M-1 sends 1 event for 1 click after a bind of the root and then of the page', () => {
    const [root] = mount(part) as [HTMLButtonElement];
    const count = heard(root, part);
    part.one(root);
    part.one(root);
    part.all(document);
    buttonOf(root, part).click();
    expect(count()).toBe(1);
  });

  it('M-1 binds the scope itself when the scope is a root', () => {
    const [root] = mount(part) as [HTMLButtonElement];
    const count = heard(root, part);
    part.all(root);
    buttonOf(root, part).click();
    expect(count()).toBe(1);
  });

  it('M-1 keeps a new bind when an old cleanup runs again', () => {
    const [root] = mount(part) as [HTMLButtonElement];
    const count = heard(root, part);
    const old = part.one(root);
    old();
    part.one(root);
    old();
    part.one(root);
    buttonOf(root, part).click();
    expect(count()).toBe(1);
  });

  it('M-2 gives the first markup back on cleanup, with each control hidden', () => {
    const [root] = mount(part) as [HTMLButtonElement];
    const before = root.outerHTML;
    const stop = part.one(root);
    expect(root.outerHTML).not.toBe(before);
    stop();
    expect(root.outerHTML).toBe(before);
  });
});

describe.each(['InlineDiff', 'ChangePreview', 'ReviewPanel'])('the status of the %s', (name) => {
  const part = cases[name] as Case;
  const status = (root: HTMLElement) => root.querySelector('[data-ui-status]')?.textContent;

  it('M-19 clears an old message before it says the new one', async () => {
    const [root] = mount(part) as [HTMLButtonElement];
    part.one(root);
    buttonOf(root, part).click();
    expect(status(root)).toBe('');
    await twoFrames();
    expect(status(root)).toMatch(/^(Accepted|Applied|Committed)$/);
  });

  it('M-19 says no late message after the cleanup', async () => {
    const [root] = mount(part) as [HTMLButtonElement];
    const stop = part.one(root);
    buttonOf(root, part).click();
    stop();
    await twoFrames();
    expect(status(root)).toBe('');
  });
});
