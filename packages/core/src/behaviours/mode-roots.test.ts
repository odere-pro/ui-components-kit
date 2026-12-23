import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as mode from './mode.ts';
import { bound, fakeEnv, frame, frames, modeSwitch, nextFrame } from './mode.fixtures.ts';

const rootOf = (button: HTMLElement): HTMLElement =>
  button.closest<HTMLElement>('[data-ui-mode]') as HTMLElement;

const windowThatPrefers = (scheme: 'dark' | 'light'): Window =>
  ({
    document,
    localStorage: undefined,
    matchMedia: (query: string) => ({
      matches: query === `(prefers-color-scheme: ${scheme})`,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
    }),
  }) as unknown as Window;

describe('H-2 mode binds 1 root, and each switch of the page shows the same mode', () => {
  beforeEach(() => {
    delete document.documentElement.dataset.mode;
    document.body.replaceChildren();
    frames.length = 0;
  });

  afterEach(() => bound.splice(0).forEach((unbind) => unbind()));

  it('repaints a switch that another call bound', async () => {
    const first = modeSwitch();
    const second = modeSwitch();
    const { env } = fakeEnv();
    bound.push(mode.bindModeSwitch(rootOf(first.button), env, { frame }));
    bound.push(mode.bindModeSwitch(rootOf(second.button), fakeEnv().env, { frame }));
    first.button.click();
    expect(first.button.textContent).toBe('Light');
    await vi.waitFor(() => expect(second.button.textContent).toBe('Light'));
    expect(second.button.getAttribute('aria-label')).toBe('Light: To dark');
    nextFrame();
    expect([first.status.textContent, second.status.textContent]).toEqual(['Light', '']);
    second.button.click();
    await vi.waitFor(() => expect(first.button.textContent).toBe('Dark'));
  });

  it('repaints when the page itself sets the mode', async () => {
    const { button, status } = modeSwitch();
    const { env } = fakeEnv();
    bound.push(mode.bindModeSwitch(rootOf(button), env, { frame }));
    env.root.dataset.mode = 'light';
    await vi.waitFor(() => expect(button.textContent).toBe('Light'));
    nextFrame();
    expect(status.textContent).toBe('');
  });

  it('binds the scope itself when the scope is the ModeSwitch', () => {
    const { button } = modeSwitch();
    const { env } = fakeEnv();
    bound.push(mode.bindModeSwitches(rootOf(button), env, { frame }));
    expect(button.hidden).toBe(false);
    button.click();
    expect(env.root.dataset.mode).toBe('light');
  });

  it('M-1 switches once for 1 click after a bind of the root and then of the page', () => {
    const { button } = modeSwitch();
    const { env, saved } = fakeEnv();
    bound.push(mode.bindModeSwitch(rootOf(button), env, { frame }));
    bound.push(mode.bindModeSwitches(document, env, { frame }));
    button.click();
    expect(saved).toEqual(['light']);
  });

  it('M-2 hides the button on cleanup, and paints and says nothing after it', async () => {
    const { button, status } = modeSwitch();
    const { env } = fakeEnv();
    const stop = mode.bindModeSwitch(rootOf(button), env, { frame });
    button.click();
    stop();
    expect(button.hidden).toBe(true);
    env.root.dataset.mode = 'dark';
    await new Promise((done) => setTimeout(done, 5));
    nextFrame();
    expect(button.textContent).toBe('Light');
    expect(status.textContent).toBe('');
  });

  it.each([
    ['light', 'Light'],
    ['dark', 'Dark'],
  ] as const)('M-19 shows the mode of a system that prefers %s', (scheme, label) => {
    const { button } = modeSwitch();
    bound.push(
      mode.bindModeSwitch(rootOf(button), mode.browserEnv(windowThatPrefers(scheme)), { frame }),
    );
    expect(button.textContent).toBe(label);
  });

  it('L-13 stores the mode under a key with the prefix of the library, also before the paint', () => {
    expect(mode.MODE_KEY).toBe('odere-pro-mode');
    window.localStorage.setItem('mode', 'light');
    (new Function(mode.prePaint) as () => void)();
    expect(document.documentElement.dataset.mode).toBeUndefined();
    window.localStorage.setItem('odere-pro-mode', 'light');
    (new Function(mode.prePaint) as () => void)();
    expect(document.documentElement.dataset.mode).toBe('light');
    window.localStorage.clear();
  });
});
