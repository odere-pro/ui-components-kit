import { afterEach, describe, expect, it, vi } from 'vitest';
import { bindCopy, keyboard } from './copy.ts';

function setup() {
  document.body.replaceChildren();
  const pre = document.createElement('pre');
  pre.textContent = '  npm run build  ';
  const button = document.createElement('button');
  button.dataset.label = 'Copy';
  button.dataset.done = 'Copied';
  button.dataset.fallback = 'Select the text';
  button.textContent = 'Copy';
  document.body.append(pre, button);
  return { pre, button };
}

const flush = async () => {
  for (let i = 0; i < 10; i += 1) await Promise.resolve();
};

describe('C-1 copy', () => {
  afterEach(() => vi.useRealTimers());

  it('copies the trimmed text, says so, then shows the label again', async () => {
    vi.useFakeTimers();
    const { pre, button } = setup();
    const written: string[] = [];
    bindCopy(button, pre, { writeText: async (text) => void written.push(text) }, 50);
    button.click();
    await flush();
    expect(written).toEqual(['npm run build']);
    expect(button.textContent).toBe('Copied');
    vi.advanceTimersByTime(50);
    expect(button.textContent).toBe('Copy');
  });

  it('shows the fallback text when the write is refused', async () => {
    const { pre, button } = setup();
    bindCopy(button, pre, { writeText: () => Promise.reject(new Error('denied')) }, 5);
    button.click();
    await flush();
    expect(button.textContent).toBe('Select the text');
  });

  it('shows the fallback text without a writer or when the write throws', async () => {
    const { pre, button } = setup();
    bindCopy(button, pre, undefined, 5);
    button.click();
    await flush();
    expect(button.textContent).toBe('Select the text');
    const other = setup();
    bindCopy(
      other.button,
      other.pre,
      {
        writeText: () => {
          throw new Error('not secure');
        },
      },
      5,
    );
    other.button.click();
    await flush();
    expect(other.button.textContent).toBe('Select the text');
  });

  it('writes empty text when the button has no texts', async () => {
    document.body.replaceChildren();
    const pre = document.createElement('pre');
    const button = document.createElement('button');
    document.body.append(pre, button);
    const written: string[] = [];
    bindCopy(button, pre, { writeText: async (text) => void written.push(text) }, 5);
    button.click();
    await flush();
    expect(written).toEqual(['']);
    expect(button.textContent).toBe('');
  });

  it('stops after cleanup and clears the pending label reset', async () => {
    vi.useFakeTimers();
    const { pre, button } = setup();
    const written: string[] = [];
    const stop = bindCopy(button, pre, { writeText: async (text) => void written.push(text) }, 50);
    button.click();
    await flush();
    stop();
    vi.advanceTimersByTime(50);
    expect(button.textContent).toBe('Copied');
    button.click();
    await flush();
    expect(written).toHaveLength(1);
  });

  it('lists its keys', () => {
    expect(keyboard.map((entry) => entry.key)).toEqual(['Enter, Space']);
  });
});
