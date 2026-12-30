import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { bindModeSwitches, browserEnv, MODE_KEY } from './mode.ts';
import { bind, bound, fakeEnv, modeSwitch, pressed } from './mode.fixtures.ts';
import { comeBack } from './shared/page-return.fixtures.ts';

const page = document.documentElement;

const otherTabStores = (key: string | null, store?: () => void): void => {
  store?.();
  window.dispatchEvent(new StorageEvent('storage', { key }));
};

const clear = () => {
  delete page.dataset.mode;
  document.body.replaceChildren();
  window.localStorage.clear();
};

describe('S-4 each open page shows the stored mode', () => {
  beforeEach(clear);
  afterEach(() => {
    bound.splice(0).forEach((unbind) => unbind());
    clear();
  });

  it('follows a mode that another tab stores', async () => {
    const button = modeSwitch();
    const { env, saved } = fakeEnv();
    bind(env);
    expect(pressed(button)).toBe('true');
    otherTabStores(MODE_KEY, () => saved.push('light'));
    expect(page.dataset.mode).toBe('light');
    await vi.waitFor(() => expect(pressed(button)).toBe('false'));
    expect(saved).toEqual(['light']);
  });

  it('keeps its mode for another key, a cleared storage and a bad value', async () => {
    const button = modeSwitch();
    const { env, saved } = fakeEnv();
    bind(env);
    button.click();
    otherTabStores('another-key', () => saved.push('dark'));
    expect(page.dataset.mode).toBe('light');
    otherTabStores(null, () => saved.splice(0));
    expect(page.dataset.mode).toBe('light');
    otherTabStores(MODE_KEY, () => saved.push('sepia'));
    expect(page.dataset.mode).toBe('light');
    await vi.waitFor(() => expect(pressed(button)).toBe('false'));
  });

  it('shows the stored mode when the browser gives the page back from its cache', async () => {
    const button = modeSwitch();
    const { env, saved } = fakeEnv();
    bind(env);
    saved.push('light');
    comeBack({ persisted: false });
    expect(page.dataset.mode).toBeUndefined();
    comeBack({ persisted: true });
    expect(page.dataset.mode).toBe('light');
    await vi.waitFor(() => expect(pressed(button)).toBe('false'));
  });

  it('listens to the window, and stops after the cleanup', async () => {
    const button = modeSwitch();
    const stop = bindModeSwitches(document, browserEnv(window));
    const store = () => window.localStorage.setItem(MODE_KEY, 'light');
    stop();
    otherTabStores(MODE_KEY, store);
    comeBack({ persisted: true });
    expect(page.dataset.mode).toBeUndefined();
    bound.push(bindModeSwitches(document, browserEnv(window)));
    otherTabStores(MODE_KEY, store);
    expect(page.dataset.mode).toBe('light');
    await vi.waitFor(() => expect(pressed(button)).toBe('false'));
  });
});
