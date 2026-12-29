import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  bindModeSwitches,
  browserEnv,
  currentMode,
  isShortcut,
  keyboard,
  keyShortcuts,
  MODE_KEY,
  nextMode,
  prePaint,
  restoreMode,
} from './mode.ts';
import { bind, bound, fakeEnv, modeSwitch, press, pressed } from './mode.fixtures.ts';

describe('W21-12 mode', () => {
  beforeEach(() => {
    delete document.documentElement.dataset.mode;
    document.body.replaceChildren();
  });

  afterEach(() => bound.splice(0).forEach((unbind) => unbind()));

  it('takes the set mode first and the system mode next', () => {
    const root = document.documentElement;
    expect(currentMode(root, true)).toBe('light');
    expect(currentMode(root, false)).toBe('dark');
    root.dataset.mode = 'dark';
    expect(currentMode(root, true)).toBe('dark');
    root.dataset.mode = 'sepia';
    expect(currentMode(root, true)).toBe('light');
    expect([nextMode('dark'), nextMode('light')]).toEqual(['light', 'dark']);
  });

  it('takes the key only without a modifier and outside a field', () => {
    const input = document.createElement('input');
    document.body.append(input);
    const event = (init: KeyboardEventInit, target: EventTarget = document.body) => {
      const e = new KeyboardEvent('keydown', init);
      Object.defineProperty(e, 'target', { value: target });
      return e;
    };
    expect(isShortcut(event({ key: 'T' }), 't')).toBe(true);
    expect(isShortcut(event({ key: 't', metaKey: true }), 't')).toBe(false);
    expect(isShortcut(event({ key: 't', ctrlKey: true }), 't')).toBe(false);
    expect(isShortcut(event({ key: 't', altKey: true }), 't')).toBe(false);
    expect(isShortcut(event({ key: 't' }, input), 't')).toBe(false);
    expect(isShortcut(event({ key: 'x' }), 't')).toBe(false);
  });

  it('writes the shortcut in capitals', () => {
    expect(keyShortcuts(undefined)).toBe('T');
    expect(keyShortcuts('')).toBe('T');
    expect(keyShortcuts('m')).toBe('M');
  });

  it('shows the button when it binds, and skips a switch with no button', () => {
    const { env } = fakeEnv();
    const button = modeSwitch();
    const empty = document.createElement('span');
    empty.dataset.uiMode = '';
    document.body.append(empty);
    bind(env);
    expect(button.hidden).toBe(false);
  });

  it('Q-10 switches the mode on a click, stores it and changes only the pressed state', async () => {
    const { env, saved } = fakeEnv();
    const first = modeSwitch();
    const second = modeSwitch();
    bind(env);
    expect([pressed(first), pressed(second)]).toEqual(['true', 'true']);
    first.click();
    expect(env.root.dataset.mode).toBe('light');
    expect(saved).toEqual(['light']);
    expect(pressed(first)).toBe('false');
    await vi.waitFor(() => expect(pressed(second)).toBe('false'));
    expect([first.textContent, second.textContent]).toEqual(['Dark mode', 'Dark mode']);
    expect(first.hasAttribute('aria-label')).toBe(false);
    first.click();
    expect(pressed(first)).toBe('true');
    expect(saved).toEqual(['light', 'dark']);
  });

  it('Q-10 sets the pressed state before the button shows', () => {
    const { env } = fakeEnv(true);
    const button = modeSwitch();
    const states: (string | null)[] = [];
    Object.defineProperty(button, 'hidden', { set: () => void states.push(pressed(button)) });
    bind(env);
    expect(states).toEqual(['false']);
  });

  it('restores a stored mode and ignores a bad or missing one', () => {
    const { env } = fakeEnv();
    expect(restoreMode(env)).toBeNull();
    env.storage?.setItem(MODE_KEY, 'light');
    expect(restoreMode(env)).toBe('light');
    expect(env.root.dataset.mode).toBe('light');
    delete env.root.dataset.mode;
    env.storage?.setItem(MODE_KEY, 'sepia');
    expect(restoreMode(env)).toBeNull();
    expect(env.root.dataset.mode).toBeUndefined();
    expect(restoreMode({ root: env.root, storage: undefined })).toBeNull();
    const refused = {
      getItem: () => {
        throw new Error('denied');
      },
      setItem: () => undefined,
    };
    expect(restoreMode({ root: env.root, storage: refused })).toBeNull();
  });

  it('follows a change of the system mode, and stops after cleanup', () => {
    const { env, listeners } = fakeEnv(true);
    const button = modeSwitch();
    const unbind = bind(env);
    expect(pressed(button)).toBe('false');
    expect(listeners.size).toBe(1);
    env.query = { ...env.query, matches: false };
    listeners.forEach((fn) => fn());
    expect(pressed(button)).toBe('true');
    unbind();
    expect(listeners.size).toBe(0);
    press('t', button);
    button.click();
    expect(env.root.dataset.mode).toBeUndefined();
  });

  it('keeps working when the storage refuses the write or is missing', () => {
    const { env } = fakeEnv();
    env.storage = {
      getItem: () => null,
      setItem: () => {
        throw new Error('full');
      },
    };
    const button = modeSwitch();
    bind(env);
    button.click();
    expect(env.root.dataset.mode).toBe('light');
    env.storage = undefined;
    button.click();
    expect(env.root.dataset.mode).toBe('dark');
  });

  it('uses the default shortcut for a button with no shortcut', () => {
    const { env } = fakeEnv();
    const root = document.createElement('span');
    root.dataset.uiMode = '';
    root.innerHTML = '<button></button>';
    document.body.append(root);
    bind(env);
    const button = root.querySelector('button') as HTMLButtonElement;
    expect(pressed(button)).toBe('true');
    button.click();
    press('t', button);
    expect(env.root.dataset.mode).toBe('dark');
  });

  it('reads the system mode and the storage of the window', () => {
    const env = browserEnv(window);
    expect(env.root).toBe(document.documentElement);
    expect(typeof env.query.matches).toBe('boolean');
    expect(env.storage).toBe(window.localStorage);
  });

  it('gives no storage when the window refuses it', () => {
    const win = Object.create(window, {
      localStorage: {
        get: () => {
          throw new Error('denied');
        },
      },
      document: { value: document },
      matchMedia: { value: window.matchMedia.bind(window) },
    }) as Window;
    expect(browserEnv(win).storage).toBeUndefined();
  });

  it('gives a pre-paint snippet that sets a stored mode and ignores a bad one', () => {
    const run = new Function(prePaint) as () => void;
    window.localStorage.setItem(MODE_KEY, 'light');
    run();
    expect(document.documentElement.dataset.mode).toBe('light');
    delete document.documentElement.dataset.mode;
    window.localStorage.setItem(MODE_KEY, 'sepia');
    run();
    expect(document.documentElement.dataset.mode).toBeUndefined();
    window.localStorage.removeItem(MODE_KEY);
  });

  it('binds a switch once, and binds it again after the cleanup', () => {
    const { env, saved } = fakeEnv();
    const button = modeSwitch();
    const stop = bindModeSwitches(document, env);
    const second = bindModeSwitches(document, env);
    button.click();
    expect(saved).toEqual(['light']);
    second();
    stop();
    expect(button.closest('[data-ui-mode]')?.hasAttribute('data-ui-bound')).toBe(false);
    bound.push(bindModeSwitches(document, env));
    button.click();
    expect(saved).toEqual(['light', 'dark']);
  });

  it('lists its keys', () => {
    expect(keyboard.map((entry) => entry.key)).toEqual(['Enter, Space', 'T']);
  });
});
