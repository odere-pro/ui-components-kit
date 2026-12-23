import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { nextFrame, settled } from './wait.ts';
import { addHtml, clearPage } from './testing/page.ts';

beforeEach(clearPage);
afterEach(() => {
  vi.restoreAllMocks();
});

const stateOf = (wait: Promise<void>) =>
  Promise.race([wait.then(() => 'done'), nextFrame().then(() => 'waits')]);

test('nextFrame ends at the next frame and not before it', async () => {
  const frames: FrameRequestCallback[] = [];
  const spy = vi
    .spyOn(window, 'requestAnimationFrame')
    .mockImplementation((run) => frames.push(run));
  const wait = nextFrame();
  spy.mockRestore();
  expect(await stateOf(wait)).toBe('waits');
  expect(frames).toHaveLength(1);
  frames[0]?.(0);
  expect(await stateOf(wait)).toBe('done');
});

test('settled waits until the last animation of the element ends', async () => {
  const element = addHtml('');
  const [first, last] = [1, 2].map(() => element.animate({ opacity: [0, 1] }, 1_000_000));
  const wait = settled(element);
  first?.finish();
  expect(await stateOf(wait)).toBe('waits');
  last?.finish();
  expect(await stateOf(wait)).toBe('done');
});

test('settled ends for a cancelled animation and for no animation', async () => {
  const element = addHtml('');
  expect(await stateOf(settled(element))).toBe('done');
  const animation = element.animate({ opacity: [0, 1] }, 1_000_000);
  const wait = settled(element);
  animation.cancel();
  expect(await stateOf(wait)).toBe('done');
});
