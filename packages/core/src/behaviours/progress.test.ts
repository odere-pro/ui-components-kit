import { describe, expect, it, vi } from 'vitest';
import {
  bindProgress,
  clampValue,
  fillTemplate,
  percentRead,
  watchProgress,
  bindProgressStops,
} from './progress.ts';

describe('C-1 progress', () => {
  it('gives the percent of the page that the reader passed', () => {
    expect(percentRead(0, 3000, 1000)).toBe(0);
    expect(percentRead(1000, 3000, 1000)).toBe(50);
    expect(percentRead(5000, 3000, 1000)).toBe(100);
    expect(percentRead(-40, 3000, 1000)).toBe(0);
    expect(percentRead(0, 800, 1000)).toBe(100);
    expect(percentRead(0, 1000, 1000)).toBe(100);
  });

  it('sets the value of the bar and the text, with no style attribute', () => {
    const box = document.createElement('div');
    box.dataset.text = '{percent}%';
    const bar = document.createElement('progress');
    bar.max = 100;
    const out = document.createElement('span');
    out.dataset.uiProgressText = '';
    box.append(bar, out);
    const paint = bindProgress(box);
    paint(42);
    expect(bar.value).toBe(42);
    bar.max = 200;
    paint(50);
    expect(bar.value).toBe(100);
    paint(42);
    expect(out.textContent).toBe('42%');
    expect(bar.hasAttribute('style')).toBe(false);
  });

  it('paints each bar of the page on load and once for each frame of scroll', async () => {
    document.body.replaceChildren();
    const box = document.createElement('div');
    box.dataset.uiProgress = '';
    const bar = document.createElement('progress');
    bar.max = 100;
    box.append(bar);
    document.body.append(box);
    const stop = watchProgress(document, window);
    expect(bar.value).toBe(100);
    bar.value = 0;
    window.dispatchEvent(new Event('scroll'));
    window.dispatchEvent(new Event('scroll'));
    await new Promise((resolve) => requestAnimationFrame(resolve));
    expect(bar.value).toBe(100);
    stop();
    bar.value = 0;
    window.dispatchEvent(new Event('resize'));
    expect(bar.value).toBe(0);
  });

  it('M-19 paints 2 bars of 1 page with the part of the page that the reader passed', async () => {
    document.body.innerHTML =
      '<div data-ui-progress><progress max="100"></progress></div>'.repeat(2) +
      '<div data-ui-progress><progress max="8"></progress></div>';
    const values = () => [...document.querySelectorAll('progress')].map((bar) => bar.value);
    const win = Object.create(window, {
      scrollY: { value: 0, writable: true },
      innerHeight: { value: 1000 },
      document: { value: { documentElement: { scrollHeight: 3000 } } },
      addEventListener: { value: window.addEventListener.bind(window) },
      removeEventListener: { value: window.removeEventListener.bind(window) },
      requestAnimationFrame: { value: window.requestAnimationFrame.bind(window) },
      cancelAnimationFrame: { value: window.cancelAnimationFrame.bind(window) },
    }) as Window & { scrollY: number };
    const stop = watchProgress(document, win);
    expect(values()).toEqual([0, 0, 0]);
    win.scrollY = 500;
    window.dispatchEvent(new Event('scroll'));
    await vi.waitFor(() => expect(values()).toEqual([25, 25, 2]));
    win.scrollY = 2000;
    window.dispatchEvent(new Event('resize'));
    expect(values()).toEqual([100, 100, 8]);
    stop();
  });

  it('M-19 paints the bar when the scope is the ProgressBar itself', () => {
    document.body.innerHTML = '<div data-ui-progress><progress max="100"></progress></div>';
    watchProgress(document.body.firstElementChild as HTMLElement, window)();
    expect(document.querySelector('progress')?.value).toBe(100);
  });

  it('C-42 runs no queued frame after cleanup', async () => {
    document.body.replaceChildren();
    const box = document.createElement('div');
    box.dataset.uiProgress = '';
    const bar = document.createElement('progress');
    bar.max = 100;
    box.append(bar);
    document.body.append(box);
    const stop = watchProgress(document, window);
    bar.value = 0;
    window.dispatchEvent(new Event('scroll'));
    stop();
    await new Promise((resolve) => requestAnimationFrame(resolve));
    expect(bar.value).toBe(0);
  });

  it('writes the plain number when no template is given', () => {
    const box = document.createElement('div');
    const out = document.createElement('span');
    out.dataset.uiProgressText = '';
    box.append(out);
    bindProgress(box)(7);
    expect(out.textContent).toBe('7');
    expect(() => bindProgress(document.createElement('div'))(7)).not.toThrow();
  });
});

describe('W22-3 progress keeps the value in range and gives the value text', () => {
  it('keeps the value between 0 and max', () => {
    expect(clampValue(140, 100)).toBe(100);
    expect(clampValue(-3, 100)).toBe(0);
    expect(clampValue(5, 8)).toBe(5);
    expect(clampValue(0, 8)).toBe(0);
  });

  it('refuses a max of 0, below 0 or NaN, and a value of NaN, with the prop name', () => {
    expect(() => clampValue(5, 0)).toThrow(/^max:/);
    expect(() => clampValue(5, -1)).toThrow(/^max:/);
    expect(() => clampValue(5, Number.NaN)).toThrow(/^max:/);
    expect(() => clampValue(Number.NaN, 100)).toThrow(/^value:/);
  });

  it('sets aria-valuetext on the bar to the value text', () => {
    const box = document.createElement('div');
    box.dataset.text = '{percent}% of the guide';
    const bar = document.createElement('progress');
    bar.max = 8;
    box.append(bar);
    bindProgress(box)(50);
    expect(bar.value).toBe(4);
    expect(bar.getAttribute('aria-valuetext')).toBe('50% of the guide');
  });

  it('leaves the detail under the bar as the page wrote it', () => {
    const box = document.createElement('div');
    box.innerHTML =
      '<progress max="100"></progress><span data-ui-progress-text></span><p>Part 2 of 9</p>';
    bindProgress(box)(50);
    expect(box.querySelector('p')?.textContent).toBe('Part 2 of 9');
  });

  it('changes only the first {percent} of the template', () => {
    expect(fillTemplate('{percent}% and {percent}', 7)).toBe('7% and {percent}');
  });
});

describe('Q-22 the button that stops the work', () => {
  it('sends stop from the root, and hides after the cleanup', () => {
    document.body.innerHTML =
      '<div data-ui-progress-stop><button data-value="stop" hidden>Cancel</button></div>';
    const button = document.querySelector('button') as HTMLButtonElement;
    const heard: EventTarget[] = [];
    const hear = (event: Event): void => void heard.push(event.target as EventTarget);
    document.body.addEventListener('stop', hear);
    const stop = bindProgressStops(document);
    expect(button.hidden).toBe(false);
    button.click();
    stop();
    button.click();
    document.body.removeEventListener('stop', hear);
    expect(heard).toEqual([button.parentElement]);
    expect(button.hidden).toBe(true);
  });
});
