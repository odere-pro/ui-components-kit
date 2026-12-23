import { afterEach, describe, expect, it, vi } from 'vitest';
import { bindCopy, bindCopyButtons, keyboard, type TextWriter } from './copy.ts';

const frames: (() => void)[] = [];
const frame = (run: () => void): void => void frames.push(run);
const nextFrame = (): void => frames.splice(0).forEach((run) => run());

function setup(withCode = true): HTMLElement {
  document.body.replaceChildren();
  frames.length = 0;
  const root = document.createElement('div');
  root.dataset.uiCopy = '';
  root.innerHTML = `<button type="button" hidden data-label="Copy" data-done="Copied" data-error="Select the text" data-error-label="Error"><span data-ui-copy-label>Copy</span></button><span data-ui-copy-live aria-live="polite"><span></span></span>`;
  if (withCode) root.insertAdjacentHTML('beforeend', '<pre>  npm run build  </pre>');
  document.body.append(root);
  return root;
}

const parts = (root: HTMLElement) => ({
  button: root.querySelector('button') as HTMLButtonElement,
  label: root.querySelector('[data-ui-copy-label]') as HTMLElement,
  live: root.querySelector('[data-ui-copy-live] > span') as HTMLElement,
});

const flush = async () => {
  for (let i = 0; i < 10; i += 1) await Promise.resolve();
};

const writer = (written: string[]): TextWriter => ({
  writeText: async (text) => void written.push(text),
});
const refused: TextWriter = { writeText: () => Promise.reject(new Error('denied')) };

describe('W21-11 copy', () => {
  afterEach(() => vi.useRealTimers());

  it('shows the button when it binds, and leaves it hidden with no code block', () => {
    const root = setup();
    bindCopy(root, writer([]), { frame });
    expect(parts(root).button.hidden).toBe(false);
    const bare = setup(false);
    bindCopy(bare, writer([]), { frame });
    expect(parts(bare).button.hidden).toBe(true);
  });

  it('L-7 keeps the indent of the first line, says so in the label and the live region, then resets both', async () => {
    vi.useFakeTimers();
    const root = setup();
    const { button, label, live } = parts(root);
    const written: string[] = [];
    bindCopy(root, writer(written), { resetMs: 50, frame });
    button.click();
    await flush();
    expect(written).toEqual(['  npm run build']);
    expect(label.textContent).toBe('Copied');
    expect(button.dataset.state).toBe('done');
    expect(live.textContent).toBe('');
    nextFrame();
    expect(live.textContent).toBe('Copied');
    vi.advanceTimersByTime(50);
    expect(label.textContent).toBe('Copy');
    expect(button.dataset.state).toBeUndefined();
    expect(live.textContent).toBe('');
  });

  it('shows the error text and keeps it until the next press', async () => {
    vi.useFakeTimers();
    const root = setup();
    const { button, label, live } = parts(root);
    bindCopy(root, refused, { resetMs: 5, frame });
    button.click();
    await flush();
    nextFrame();
    vi.advanceTimersByTime(1000);
    expect(label.textContent).toBe('Error: Select the text');
    expect(button.dataset.state).toBe('error');
    expect(live.textContent).toBe('Error: Select the text');
  });

  it('shows the error text without a writer or when the write throws', async () => {
    const root = setup();
    bindCopy(root, undefined, { frame });
    parts(root).button.click();
    await flush();
    expect(parts(root).label.textContent).toBe('Error: Select the text');
    const thrown = setup();
    bindCopy(
      thrown,
      {
        writeText: () => {
          throw new Error('sync');
        },
      },
      { frame },
    );
    parts(thrown).button.click();
    await flush();
    expect(parts(thrown).label.textContent).toBe('Error: Select the text');
  });

  it('cancels the old reset on each press, so a second result stays its full time', async () => {
    vi.useFakeTimers();
    const root = setup();
    const { button, label } = parts(root);
    bindCopy(root, writer([]), { resetMs: 50, frame });
    button.click();
    await flush();
    vi.advanceTimersByTime(40);
    button.click();
    await flush();
    vi.advanceTimersByTime(20);
    expect(label.textContent).toBe('Copied');
    vi.advanceTimersByTime(30);
    expect(label.textContent).toBe('Copy');
  });

  it('clears the live region first, so the same result is said again', async () => {
    const root = setup();
    const { button, live } = parts(root);
    bindCopy(root, writer([]), { frame });
    button.click();
    await flush();
    nextFrame();
    button.click();
    await flush();
    expect(live.textContent).toBe('');
    nextFrame();
    expect(live.textContent).toBe('Copied');
  });

  it('stops after cleanup and clears the pending reset', async () => {
    vi.useFakeTimers();
    const root = setup();
    const { button, label } = parts(root);
    const written: string[] = [];
    const stop = bindCopy(root, writer(written), { resetMs: 50, frame });
    button.click();
    await flush();
    stop();
    expect(button.hidden).toBe(true);
    expect(label.textContent).toBe('Copy');
    label.textContent = 'Other';
    vi.advanceTimersByTime(50);
    expect(label.textContent).toBe('Other');
    button.click();
    await flush();
    expect(written).toHaveLength(1);
  });

  it('L-7 removes the empty lines around the code, and no indent', async () => {
    const root = setup();
    (root.querySelector('pre') as HTMLElement).textContent =
      '\n \n    if (a) {\n      b\n    }\n\n';
    const written: string[] = [];
    bindCopy(root, writer(written), { frame });
    parts(root).button.click();
    await flush();
    expect(written).toEqual(['    if (a) {\n      b\n    }']);
  });

  it('M-6 keeps the error text when an older good copy ends its delay', async () => {
    vi.useFakeTimers();
    const root = setup();
    const { button, label } = parts(root);
    const ends: Array<[() => void, (reason: Error) => void]> = [];
    const slow: TextWriter = {
      writeText: () => new Promise<void>((done, fail) => ends.push([done, fail])),
    };
    bindCopy(root, slow, { resetMs: 50, frame });
    button.click();
    button.click();
    ends[0]?.[0]();
    await flush();
    ends[1]?.[1](new Error('denied'));
    await flush();
    vi.advanceTimersByTime(1000);
    expect(label.textContent).toBe('Error: Select the text');
  });

  it('M-19 shows the result for 1500 ms when no option sets the delay', async () => {
    vi.useFakeTimers();
    const root = setup();
    const { button, label } = parts(root);
    bindCopy(root, writer([]), { frame });
    button.click();
    await flush();
    vi.advanceTimersByTime(1499);
    expect(label.textContent).toBe('Copied');
    vi.advanceTimersByTime(1);
    expect(label.textContent).toBe('Copy');
  });

  it('M-19 says no late message after the cleanup or the reset', async () => {
    vi.useFakeTimers();
    const root = setup();
    const { button, live } = parts(root);
    const stop = bindCopy(root, writer([]), { resetMs: 50, frame });
    button.click();
    await flush();
    vi.advanceTimersByTime(50);
    nextFrame();
    expect(live.textContent).toBe('');
    button.click();
    await flush();
    stop();
    nextFrame();
    expect(live.textContent).toBe('');
  });

  it('binds each copy root under a node, and one cleanup stops them all', async () => {
    const first = setup();
    const second = first.cloneNode(true) as HTMLElement;
    document.body.append(second);
    const written: string[] = [];
    const stop = bindCopyButtons(document.body, writer(written), { frame });
    expect(parts(second).button.hidden).toBe(false);
    parts(second).button.click();
    await flush();
    stop();
    parts(first).button.click();
    await flush();
    expect(written).toEqual(['  npm run build']);
  });

  it('binds a root once, and binds it again after the cleanup', async () => {
    const root = setup();
    const written: string[] = [];
    const stop = bindCopy(root, writer(written), { frame });
    const second = bindCopy(root, refused, { frame });
    parts(root).button.click();
    await flush();
    expect(written).toHaveLength(1);
    expect(parts(root).label.textContent).toBe('Copied');
    second();
    stop();
    expect(root.dataset.uiBound).toBeUndefined();
    bindCopy(root, refused, { frame });
    parts(root).button.click();
    await flush();
    expect(parts(root).label.textContent).toBe('Error: Select the text');
  });

  it('shows no result for a write that ends after the cleanup', async () => {
    const root = setup();
    let finish = (): void => undefined;
    const slow: TextWriter = {
      writeText: () => new Promise<void>((resolve) => (finish = resolve)),
    };
    const stop = bindCopy(root, slow, { frame });
    parts(root).button.click();
    stop();
    finish();
    await flush();
    expect(parts(root).label.textContent).toBe('Copy');
    expect(parts(root).button.dataset.state).toBeUndefined();
  });

  it('lists its keys', () => {
    expect(keyboard.map((entry) => entry.key)).toEqual(['Enter, Space']);
  });
});
