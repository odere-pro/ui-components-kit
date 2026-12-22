import { afterEach, describe, expect, it, vi } from 'vitest';
import { bindReviewPanel, bindReviewPanels, closeReviewPanel } from './review-flow.ts';

const file = (name: string, current = false) => `
  <li>
    <button type="button" data-value="${name}"${current ? ' aria-current="true"' : ''} hidden>
      <code>${name}</code>
    </button>
    <span data-ui-file-text><code>${name}</code></span>
  </li>`;

const mount = (): HTMLElement => {
  document.body.innerHTML = `
    <section data-ui-review-panel aria-labelledby="t" data-ui-closed-label="Committed">
      <h3 id="t" tabindex="-1">Count only the open orders</h3>
      <ul role="list">${file('a.ts', true)}${file('b.ts')}</ul>
      <div data-ui-changes>
        <div data-ui-nested>
          <div data-ui-actions hidden><button type="button">Accept</button></div>
          <p role="status" data-ui-status></p>
        </div>
      </div>
      <div data-ui-actions hidden>
        <button type="button" data-value="commit">Commit</button>
      </div>
      <p role="status" data-ui-status></p>
    </section>`;
  return document.querySelector<HTMLElement>('[data-ui-review-panel]') as HTMLElement;
};

const part = (root: Element, selector: string) =>
  root.querySelector<HTMLElement>(
    selector.replace(/^\[data-ui-(status|actions)\]/, ':scope > $&'),
  ) as HTMLElement;

const says = (root: Element, text: string) =>
  vi.waitFor(() => expect(part(root, '[data-ui-status]').textContent).toBe(text));

const all = (root: Element, selector: string) => [...root.querySelectorAll<HTMLElement>(selector)];

const fileButton = (root: Element, name: string) =>
  part(root, `ul > li > button[data-value="${name}"]`);

const heard = () => {
  const events: { type: string; detail: unknown }[] = [];
  for (const type of ['showFile', 'commit']) {
    document.body.addEventListener(type, (event) => {
      events.push({ type, detail: (event as CustomEvent).detail });
    });
  }
  return events;
};

afterEach(() => document.body.replaceChildren());

describe('RPB-1 the behaviour shows the file buttons and the commit button (JS-1)', () => {
  it('shows the buttons and hides the file texts when it binds', () => {
    const root = mount();
    bindReviewPanel(root);
    expect(all(root, 'ul > li > button[data-value]').every((button) => !button.hidden)).toBe(true);
    expect(all(root, '[data-ui-file-text]').every((text) => text.hidden)).toBe(true);
    expect(part(root, '[data-ui-actions]').hidden).toBe(false);
  });

  it('keeps a closed panel as it is', () => {
    const root = mount();
    root.dataset.closed = '';
    bindReviewPanel(root);
    expect(all(root, 'ul > li > button[data-value]').every((button) => button.hidden)).toBe(true);
    expect(part(root, '[data-ui-actions]').hidden).toBe(true);
  });
});

describe('RPB-2 a file button sends showFile and marks the file in view (RP-Q6 B)', () => {
  it('sends showFile with the file and moves aria-current', () => {
    const root = mount();
    const events = heard();
    bindReviewPanel(root);
    fileButton(root, 'b.ts').click();
    expect(events).toEqual([{ type: 'showFile', detail: { file: 'b.ts' } }]);
    expect(fileButton(root, 'b.ts').getAttribute('aria-current')).toBe('true');
    expect(fileButton(root, 'a.ts').hasAttribute('aria-current')).toBe(false);
  });

  it('shows a file that is named commit, and does not close the review', () => {
    const root = mount();
    fileButton(root, 'b.ts').dataset.value = 'commit';
    const events = heard();
    bindReviewPanel(root);
    fileButton(root, 'commit').click();
    expect(events).toEqual([{ type: 'showFile', detail: { file: 'commit' } }]);
    expect(root.dataset.closed).toBeUndefined();
  });

  it('changes nothing when the page refuses it', () => {
    const root = mount();
    bindReviewPanel(root);
    root.addEventListener('showFile', (event) => event.preventDefault());
    fileButton(root, 'b.ts').click();
    expect(fileButton(root, 'a.ts').getAttribute('aria-current')).toBe('true');
    expect(fileButton(root, 'b.ts').hasAttribute('aria-current')).toBe(false);
  });
});

describe('RPB-3 the commit closes the review', () => {
  it('sends commit, moves the focus to the heading, then says the closed text', async () => {
    const root = mount();
    const events = heard();
    bindReviewPanel(root);
    part(root, '[data-value="commit"]').focus();
    part(root, '[data-value="commit"]').click();
    expect(events).toEqual([{ type: 'commit', detail: null }]);
    expect(root.dataset.closed).toBe('');
    expect(part(root, '[data-ui-changes]').hidden).toBe(true);
    expect(part(root, '[data-ui-actions]').hidden).toBe(true);
    expect(all(root, 'ul > li > button[data-value]').every((button) => button.hidden)).toBe(true);
    expect(all(root, '[data-ui-file-text]').every((text) => !text.hidden)).toBe(true);
    expect(document.activeElement).toBe(part(root, 'h3'));
    expect(part(root, '[data-ui-status]').textContent).toBe('');
    await says(root, 'Committed');
    expect(document.querySelector('dialog')).toBeNull();
  });

  it('stays open when the page refuses the commit, and the page can close it later', async () => {
    const root = mount();
    bindReviewPanel(root);
    root.addEventListener('commit', (event) => event.preventDefault(), { once: true });
    part(root, '[data-value="commit"]').focus();
    part(root, '[data-value="commit"]').click();
    expect(root.dataset.closed).toBeUndefined();
    expect(part(root, '[data-ui-status]').textContent).toBe('');
    expect(document.activeElement).toBe(part(root, '[data-value="commit"]'));
    closeReviewPanel(root);
    await says(root, 'Committed');
    expect(document.activeElement).toBe(part(root, 'h3'));
  });

  it('does not take the focus from another part of the page when the page closes it later', async () => {
    const root = mount();
    const elsewhere = document.createElement('button');
    document.body.append(elsewhere);
    bindReviewPanel(root);
    root.addEventListener('commit', (event) => event.preventDefault(), { once: true });
    part(root, '[data-value="commit"]').click();
    elsewhere.focus();
    closeReviewPanel(root);
    await says(root, 'Committed');
    expect(document.activeElement).toBe(elsewhere);
  });

  it('a held key does not commit again', () => {
    const root = mount();
    bindReviewPanel(root);
    const event = new KeyboardEvent('keydown', {
      key: 'Enter',
      repeat: true,
      bubbles: true,
      cancelable: true,
    });
    part(root, '[data-value="commit"]').dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
  });
});

describe('RPB-4 binding and cleanup', () => {
  it('binds each ReviewPanel once and stops after the cleanup', () => {
    const root = mount();
    const events = heard();
    const stop = bindReviewPanels(document);
    const again = bindReviewPanels(document);
    fileButton(root, 'b.ts').click();
    expect(events).toHaveLength(1);
    stop();
    again();
    fileButton(root, 'a.ts').click();
    expect(events).toHaveLength(1);
    expect(root.dataset.uiBound).toBeUndefined();
  });

  it('ignores a click outside a button', () => {
    const root = mount();
    const events = heard();
    bindReviewPanel(root);
    part(root, '[data-ui-nested] button').click();
    expect(events).toEqual([]);
  });
});

describe('RPB-5 the behaviour leaves the parts of a nested InlineDiff alone', () => {
  it('lets a held key through on a button of the slot', () => {
    const root = mount();
    bindReviewPanel(root);
    const event = new KeyboardEvent('keydown', {
      key: 'Enter',
      repeat: true,
      bubbles: true,
      cancelable: true,
    });
    part(root, '[data-ui-nested] button').dispatchEvent(event);
    expect(event.defaultPrevented).toBe(false);
  });

  it('does not show the nested action row, and writes the closed text in its own status', async () => {
    const root = mount();
    bindReviewPanel(root);
    const nested = part(root, '[data-ui-nested]');
    expect(part(nested, '[data-ui-actions]').hidden).toBe(true);
    part(root, '[data-value="commit"]').click();
    await says(root, 'Committed');
    expect(part(nested, '[data-ui-status]').textContent).toBe('');
  });
});
