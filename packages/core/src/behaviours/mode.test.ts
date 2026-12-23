import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  bindModeSwitches,
  browserEnv,
  currentMode,
  isShortcut,
  keyboard,
  keyShortcuts,
  MODE_KEY,
  modeName,
  nextMode,
  prePaint,
  restoreMode,
} from './mode.ts';
import {
  bind,
  bound,
  fakeEnv,
  frame,
  frames,
  modeSwitch,
  nextFrame,
  press,
} from './mode.fixtures.ts';

describe('W21-12 mode', () => {
  beforeEach(() => {
    delete document.documentElement.dataset.mode;
    document.body.replaceChildren();
    frames.length = 0;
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

  it('writes the shortcut in capitals and the name as label, colon and action', () => {
    expect(keyShortcuts(undefined)).toBe('T');
    expect(keyShortcuts('')).toBe('T');
    expect(keyShortcuts('m')).toBe('M');
    expect(modeName('Dark', 'Switch to light mode')).toBe('Dark: Switch to light mode');
  });

  it('shows the button when it binds, and skips a switch with no button', () => {
    const { env } = fakeEnv();
    const { button } = modeSwitch();
    const empty = document.createElement('span');
    empty.dataset.uiMode = '';
    document.body.append(empty);
    bind(env);
    expect(button.hidden).toBe(false);
  });

  it('switches the mode on a click, stores it and says the new mode in the status of that switch', async () => {
    const { env, saved } = fakeEnv();
    const first = modeSwitch();
    const second = modeSwitch();
    bind(env);
    expect(first.button.textContent).toBe('Dark');
    expect(first.button.getAttribute('aria-label')).toBe('Dark: To light');
    first.button.click();
    expect(env.root.dataset.mode).toBe('light');
    expect(saved).toEqual(['light']);
    expect(first.button.textContent).toBe('Light');
    await vi.waitFor(() => expect(second.button.textContent).toBe('Light'));
    expect(first.button.getAttribute('aria-label')).toBe('Light: To dark');
    expect(first.status.textContent).toBe('');
    nextFrame();
    expect(first.status.textContent).toBe('Light');
    expect(second.status.textContent).toBe('');
  });

  it('clears the status first, so the next change is said again', () => {
    const { env } = fakeEnv();
    const { button, status } = modeSwitch();
    bind(env);
    button.click();
    nextFrame();
    button.click();
    expect(status.textContent).toBe('');
    nextFrame();
    expect(status.textContent).toBe('Dark');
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

  it('paints again with no status text when the system mode changes, and stops after cleanup', () => {
    const { env, listeners } = fakeEnv(true);
    const { button, status } = modeSwitch();
    const unbind = bind(env);
    expect(button.textContent).toBe('Light');
    expect(listeners.size).toBe(1);
    env.query = { ...env.query, matches: false };
    listeners.forEach((fn) => fn());
    expect(button.textContent).toBe('Dark');
    nextFrame();
    expect(status.textContent).toBe('');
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
    const { button } = modeSwitch();
    bind(env);
    button.click();
    expect(env.root.dataset.mode).toBe('light');
    env.storage = undefined;
    button.click();
    expect(env.root.dataset.mode).toBe('dark');
  });

  it('writes empty texts and the default shortcut for a button with no texts', () => {
    const { env } = fakeEnv();
    const root = document.createElement('span');
    root.dataset.uiMode = '';
    root.innerHTML = '<button></button>';
    document.body.append(root);
    bind(env);
    const button = root.querySelector('button') as HTMLButtonElement;
    expect(button.textContent).toBe('');
    expect(button.getAttribute('aria-label')).toBe(': ');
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
    const { button } = modeSwitch();
    const stop = bindModeSwitches(document, env, { frame });
    const second = bindModeSwitches(document, env, { frame });
    button.click();
    expect(saved).toEqual(['light']);
    second();
    stop();
    expect(button.closest('[data-ui-mode]')?.hasAttribute('data-ui-bound')).toBe(false);
    bound.push(bindModeSwitches(document, env, { frame }));
    button.click();
    expect(saved).toEqual(['light', 'dark']);
  });

  it('lists its keys', () => {
    expect(keyboard.map((entry) => entry.key)).toEqual(['Enter, Space', 'T']);
  });
});
