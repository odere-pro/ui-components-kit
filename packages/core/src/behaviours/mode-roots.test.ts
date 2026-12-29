import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as mode from './mode.ts';
import { bound, fakeEnv, modeSwitch, pressed } from './mode.fixtures.ts';

const rootOf = (button: HTMLElement): HTMLElement =>
  button.closest<HTMLElement>('[data-ui-mode]') as HTMLElement;

const windowThatPrefers = (scheme: 'dark' | 'light'): Window =>
  ({
    document,
    localStorage: undefined,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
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
  });

  afterEach(() => bound.splice(0).forEach((unbind) => unbind()));

  it('repaints a switch that another call bound', async () => {
    const first = modeSwitch();
    const second = modeSwitch();
    const { env } = fakeEnv();
    bound.push(mode.bindModeSwitch(rootOf(first), env));
    bound.push(mode.bindModeSwitch(rootOf(second), fakeEnv().env));
    first.click();
    expect(pressed(first)).toBe('false');
    await vi.waitFor(() => expect(pressed(second)).toBe('false'));
    expect([first.textContent, second.textContent]).toEqual(['Dark mode', 'Dark mode']);
    second.click();
    await vi.waitFor(() => expect(pressed(first)).toBe('true'));
  });

  it('repaints when the page itself sets the mode', async () => {
    const button = modeSwitch();
    const { env } = fakeEnv();
    bound.push(mode.bindModeSwitch(rootOf(button), env));
    env.root.dataset.mode = 'light';
    await vi.waitFor(() => expect(pressed(button)).toBe('false'));
  });

  it('binds the scope itself when the scope is the ModeSwitch', () => {
    const button = modeSwitch();
    const { env } = fakeEnv();
    bound.push(mode.bindModeSwitches(rootOf(button), env));
    expect(button.hidden).toBe(false);
    button.click();
    expect(env.root.dataset.mode).toBe('light');
  });

  it('M-1 switches once for 1 click after a bind of the root and then of the page', () => {
    const button = modeSwitch();
    const { env, saved } = fakeEnv();
    bound.push(mode.bindModeSwitch(rootOf(button), env));
    bound.push(mode.bindModeSwitches(document, env));
    button.click();
    expect(saved).toEqual(['light']);
  });

  it('M-2 hides the button on cleanup, and paints nothing after it', async () => {
    const button = modeSwitch();
    const { env } = fakeEnv();
    const stop = mode.bindModeSwitch(rootOf(button), env);
    button.click();
    stop();
    expect(button.hidden).toBe(true);
    env.root.dataset.mode = 'dark';
    await new Promise((done) => setTimeout(done, 5));
    expect(pressed(button)).toBe('false');
  });

  it.each([
    ['light', 'false'],
    ['dark', 'true'],
  ] as const)('M-19 shows the mode of a system that prefers %s', (scheme, state) => {
    const button = modeSwitch();
    bound.push(mode.bindModeSwitch(rootOf(button), mode.browserEnv(windowThatPrefers(scheme))));
    expect(pressed(button)).toBe(state);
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
