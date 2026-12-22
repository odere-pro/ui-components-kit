import { afterEach, describe, expect, it, vi } from 'vitest';
import { nextFrame } from './frame.ts';

describe('the next frame of a behaviour', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it('runs on the next animation frame when the page has frames', () => {
    const waiting: (() => void)[] = [];
    vi.stubGlobal('requestAnimationFrame', (run: () => void) => waiting.push(run));
    const run = vi.fn();
    nextFrame(run);
    expect(run).not.toHaveBeenCalled();
    waiting.forEach((next) => next());
    expect(run).toHaveBeenCalledOnce();
  });

  it('runs after a timeout of 0 ms when the page has no frames', () => {
    vi.useFakeTimers();
    vi.stubGlobal('requestAnimationFrame', undefined);
    const run = vi.fn();
    nextFrame(run);
    expect(run).not.toHaveBeenCalled();
    vi.advanceTimersByTime(0);
    expect(run).toHaveBeenCalledOnce();
  });
});
