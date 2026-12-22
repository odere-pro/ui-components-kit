import { describe, expect, it } from 'vitest';
import { bindProgress, clampValue, fillTemplate, percentRead, watchProgress } from './progress.ts';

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

  it('changes only the first {percent} of the template', () => {
    expect(fillTemplate('{percent}% and {percent}', 7)).toBe('7% and {percent}');
  });
});
