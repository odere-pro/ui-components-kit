import { afterEach, describe, expect, it, vi } from 'vitest';
import { bindInlineDiff, bindInlineDiffs } from './diff-decisions.ts';

const hunk = (id: string, decision?: 'accepted' | 'rejected', undo = true): string => `
  <div data-ui-hunk data-id="${id}" tabindex="-1"${decision ? ` data-decision="${decision}"` : ''}>
    <ol id="d-${id}" role="list"><li><span>+</span><code>line ${id}</code></li></ol>
    <div>
      <span data-ui-word${decision ? '' : ' hidden'}>${decision === 'accepted' ? 'Accepted' : decision === 'rejected' ? 'Rejected' : ''}</span>
      <div data-ui-actions hidden>
        <div data-ui-pending${decision ? ' hidden' : ''}>
          <button type="button" data-value="accept">Accept</button>
          <button type="button" data-value="reject">Reject</button>
        </div>
        <div data-ui-decided${decision ? '' : ' hidden'}>
          ${undo ? '<button type="button" data-value="undo">Undo</button>' : ''}
        </div>
      </div>
    </div>
  </div>`;

const mount = (...hunks: string[]): HTMLElement => {
  document.body.innerHTML = `
    <div data-ui-inline-diff data-accepted="Accepted" data-rejected="Rejected"
      data-all-accepted="All changes accepted" data-undone="Undone">
      ${hunks.join('')}
      <div data-ui-actions hidden>
        <button type="button" data-value="acceptAll">Accept all</button>
      </div>
      <p role="status" data-ui-status></p>
    </div>`;
  return document.querySelector<HTMLElement>('[data-ui-inline-diff]') as HTMLElement;
};

const part = (root: Element, selector: string): HTMLElement => {
  const found = root.querySelector<HTMLElement>(selector);
  if (found === null) throw new Error(`no ${selector}`);
  return found;
};

const hunkOf = (root: Element, id: string) => part(root, `[data-ui-hunk][data-id="${id}"]`);
const press = (root: Element, action: string) => part(root, `[data-value="${action}"]`).click();
const status = (root: Element) => part(root, '[data-ui-status]').textContent;
const says = (root: Element, text: string) => vi.waitFor(() => expect(status(root)).toBe(text));
const seal = (root: Element) => part(root, '[data-value="acceptAll"]') as HTMLButtonElement;

const heard = (root: Element) => {
  const events: { type: string; detail: unknown }[] = [];
  for (const type of ['accept', 'reject', 'acceptAll', 'undo']) {
    root.parentElement?.addEventListener(type, (event) =>
      events.push({ type, detail: (event as CustomEvent).detail }),
    );
  }
  return events;
};

afterEach(() => document.body.replaceChildren());

describe('IDB-1 the InlineDiff behaviour shows the buttons when it binds', () => {
  it('removes hidden from each action row and keeps the seal on while a hunk waits', () => {
    const root = mount(hunk('h1'));
    bindInlineDiff(root);
    for (const row of root.querySelectorAll<HTMLElement>('[data-ui-actions]')) {
      expect(row.hidden).toBe(false);
    }
    expect(seal(root).disabled).toBe(false);
  });

  it('turns the seal off when each hunk has a decision', () => {
    const root = mount(hunk('h1', 'accepted'), hunk('h2', 'rejected'));
    bindInlineDiff(root);
    expect(seal(root).disabled).toBe(true);
  });
});

describe('IDB-2 Accept and Reject', () => {
  it('sends accept with the id, shows the word and Undo, moves the focus to Undo', async () => {
    const root = mount(hunk('h1'), hunk('h2'));
    const events = heard(root);
    bindInlineDiff(root);
    part(hunkOf(root, 'h1'), '[data-value="accept"]').click();
    expect(events).toEqual([{ type: 'accept', detail: { id: 'h1' } }]);
    const h1 = hunkOf(root, 'h1');
    expect(h1.dataset.decision).toBe('accepted');
    expect(part(h1, '[data-ui-pending]').hidden).toBe(true);
    expect(part(h1, '[data-ui-decided]').hidden).toBe(false);
    expect(part(h1, '[data-ui-word]').textContent).toBe('Accepted');
    expect(part(h1, '[data-ui-word]').hidden).toBe(false);
    expect(document.activeElement).toBe(part(h1, '[data-value="undo"]'));
    await says(root, 'Accepted');
    expect(seal(root).disabled).toBe(false);
  });

  it('sends reject, shows the word Rejected and Undo, and turns the seal off at the last hunk', async () => {
    const root = mount(hunk('h1'));
    const events = heard(root);
    bindInlineDiff(root);
    press(root, 'reject');
    expect(events).toEqual([{ type: 'reject', detail: { id: 'h1' } }]);
    expect(hunkOf(root, 'h1').dataset.decision).toBe('rejected');
    expect(part(hunkOf(root, 'h1'), '[data-ui-decided]').hidden).toBe(false);
    expect(part(hunkOf(root, 'h1'), '[data-ui-word]').textContent).toBe('Rejected');
    expect(document.activeElement).toBe(part(hunkOf(root, 'h1'), '[data-value="undo"]'));
    await says(root, 'Rejected');
    expect(seal(root).disabled).toBe(true);
  });
});

describe('IDB-3 Undo puts a hunk back with no dialog (owner answer ID-Q7 A)', () => {
  it('puts back a rejected hunk', async () => {
    const root = mount(hunk('h1', 'rejected'));
    bindInlineDiff(root);
    expect(part(hunkOf(root, 'h1'), '[data-ui-decided]').hidden).toBe(false);
    press(root, 'undo');
    expect(hunkOf(root, 'h1').dataset.decision).toBeUndefined();
    expect(document.activeElement).toBe(part(hunkOf(root, 'h1'), '[data-value="accept"]'));
    await says(root, 'Undone');
  });

  it('sends undo with the id, shows Accept and Reject, moves the focus to Accept', async () => {
    const root = mount(hunk('h1', 'accepted'));
    const events = heard(root);
    bindInlineDiff(root);
    press(root, 'undo');
    expect(events).toEqual([{ type: 'undo', detail: { id: 'h1' } }]);
    const h1 = hunkOf(root, 'h1');
    expect(h1.dataset.decision).toBeUndefined();
    expect(part(h1, '[data-ui-pending]').hidden).toBe(false);
    expect(part(h1, '[data-ui-decided]').hidden).toBe(true);
    expect(part(h1, '[data-ui-word]').hidden).toBe(true);
    expect(document.activeElement).toBe(part(h1, '[data-value="accept"]'));
    await says(root, 'Undone');
    expect(seal(root).disabled).toBe(false);
    expect(document.querySelector('dialog')).toBeNull();
  });
});

describe('IDB-4 Accept all', () => {
  it('accepts each waiting hunk only, then moves the focus to Undo of the first', async () => {
    const root = mount(hunk('h1', 'rejected'), hunk('h2'), hunk('h3'));
    const events = heard(root);
    bindInlineDiff(root);
    press(root, 'acceptAll');
    expect(events).toEqual([{ type: 'acceptAll', detail: null }]);
    expect(hunkOf(root, 'h1').dataset.decision).toBe('rejected');
    expect(hunkOf(root, 'h2').dataset.decision).toBe('accepted');
    expect(hunkOf(root, 'h3').dataset.decision).toBe('accepted');
    expect(document.activeElement).toBe(part(hunkOf(root, 'h2'), '[data-value="undo"]'));
    await says(root, 'All changes accepted');
    expect(seal(root).disabled).toBe(true);
  });
});

describe('IDB-7 each decision is read, also the same word twice', () => {
  it('clears the status region before it reads the next message', async () => {
    const root = mount(hunk('h1'), hunk('h2'));
    bindInlineDiff(root);
    part(hunkOf(root, 'h1'), '[data-value="accept"]').click();
    await says(root, 'Accepted');
    part(hunkOf(root, 'h2'), '[data-value="accept"]').click();
    expect(status(root)).toBe('');
    await says(root, 'Accepted');
  });
});

describe('IDB-8 a held key does not repeat a decision', () => {
  it('stops the repeat of Enter and Space, and keeps the first press', () => {
    const root = mount(hunk('h1'));
    bindInlineDiff(root);
    const button = part(root, '[data-value="accept"]');
    for (const [key, repeat] of [
      ['Enter', true],
      [' ', true],
      ['Enter', false],
    ] as const) {
      const event = new KeyboardEvent('keydown', { key, repeat, bubbles: true, cancelable: true });
      button.dispatchEvent(event);
      expect(event.defaultPrevented).toBe(repeat);
    }
  });
});

describe('IDB-9 the focus has a target when a hunk has no Undo', () => {
  it('moves the focus to Accept of the next waiting hunk, then to the hunk', () => {
    const root = mount(hunk('h1', undefined, false), hunk('h2', undefined, false));
    bindInlineDiff(root);
    part(hunkOf(root, 'h1'), '[data-value="reject"]').click();
    expect(document.activeElement).toBe(part(hunkOf(root, 'h2'), '[data-value="accept"]'));
    part(hunkOf(root, 'h2'), '[data-value="reject"]').click();
    expect(document.activeElement).toBe(hunkOf(root, 'h2'));
  });

  it('moves the focus to the first hunk after Accept all', () => {
    const root = mount(hunk('h1', undefined, false));
    bindInlineDiff(root);
    press(root, 'acceptAll');
    expect(document.activeElement).toBe(hunkOf(root, 'h1'));
  });
});

describe('IDB-5 the page can cancel an event', () => {
  it.each(['accept', 'reject', 'acceptAll'])('changes nothing when %s is cancelled', (type) => {
    const root = mount(hunk('h1'));
    root.addEventListener(type, (event) => event.preventDefault());
    bindInlineDiff(root);
    press(root, type);
    expect(hunkOf(root, 'h1').dataset.decision).toBeUndefined();
    expect(status(root)).toBe('');
  });

  it('keeps the decision when undo is cancelled', () => {
    const root = mount(hunk('h1', 'accepted'));
    root.addEventListener('undo', (event) => event.preventDefault());
    bindInlineDiff(root);
    press(root, 'undo');
    expect(hunkOf(root, 'h1').dataset.decision).toBe('accepted');
  });
});

describe('M-3 a hunk that the page adds after the bind', () => {
  it('gets its buttons, and turns the seal on again', async () => {
    const root = mount(hunk('h1', 'accepted'));
    const events = heard(root);
    const stop = bindInlineDiff(root);
    expect(seal(root).disabled).toBe(true);
    hunkOf(root, 'h1').insertAdjacentHTML('afterend', hunk('h2'));
    const row = part(hunkOf(root, 'h2'), '[data-ui-actions]');
    await vi.waitFor(() => expect(row.hidden).toBe(false));
    expect(seal(root).disabled).toBe(false);
    part(hunkOf(root, 'h2'), '[data-value="accept"]').click();
    expect(events).toEqual([{ type: 'accept', detail: { id: 'h2' } }]);
    hunkOf(root, 'h2').remove();
    stop();
    root.insertAdjacentHTML('afterbegin', hunk('h3'));
    await new Promise((done) => setTimeout(done, 5));
    expect(part(hunkOf(root, 'h3'), '[data-ui-actions]').hidden).toBe(true);
  });
});

describe('IDB-6 binding and cleanup', () => {
  it('binds each InlineDiff once and stops after the cleanup', () => {
    const root = mount(hunk('h1'));
    const events = heard(root);
    const stop = bindInlineDiffs(document);
    const again = bindInlineDiffs(document);
    press(root, 'accept');
    expect(events).toHaveLength(1);
    stop();
    again();
    press(root, 'undo');
    expect(events).toHaveLength(1);
    expect(root.dataset.uiBound).toBeUndefined();
  });

  it('ignores a click outside a button', () => {
    const root = mount(hunk('h1'));
    const events = heard(root);
    bindInlineDiff(root);
    part(root, 'code').click();
    expect(events).toEqual([]);
  });
});
