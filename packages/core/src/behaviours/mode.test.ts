import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import {
  bindModeSwitch,
  bindModeSwitches,
  browserEnv,
  currentMode,
  isShortcut,
  keyboard,
  MODE_KEY,
  nextMode,
  restoreMode,
  SHORTCUT,
  type ModeEnv,
} from './mode.ts';

type Listener = () => void;

const bound: (() => void)[] = [];
const bind = (node: HTMLElement, env: ModeEnv) => {
  const stop = bindModeSwitch([node], env);
  bound.push(stop);
  return stop;
};

function fakeEnv(prefersLight = false) {
  const listeners = new Set<Listener>();
  const saved: string[] = [];
  const env: ModeEnv = {
    root: document.documentElement,
    doc: document,
    query: {
      matches: prefersLight,
      addEventListener: (_: string, fn: Listener) => listeners.add(fn),
      removeEventListener: (_: string, fn: Listener) => listeners.delete(fn),
    } as unknown as ModeEnv['query'],
    storage: {
      getItem: () => saved.at(-1) ?? null,
      setItem: (_: string, value: string) => void saved.push(value),
    },
  };
  return { env, listeners, saved };
}

function button(): HTMLButtonElement {
  const node = document.createElement('button');
  node.dataset.uiMode = '';
  node.dataset.dark = 'Dark';
  node.dataset.light = 'Light';
  node.dataset.toDark = 'To dark';
  node.dataset.toLight = 'To light';
  document.body.append(node);
  return node;
}

const press = (key: string, target: EventTarget = document.body) =>
  target.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));

describe('C-1 mode', () => {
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

  it('switches the mode on a click and on the key, and stores the choice', () => {
    const { env, saved } = fakeEnv();
    const node = button();
    bind(node, env);
    expect(node.textContent).toBe('Dark');
    expect(node.getAttribute('aria-label')).toBe('Dark: To light');
    node.click();
    expect(env.root.dataset.mode).toBe('light');
    expect(node.textContent).toBe('Light');
    expect(node.getAttribute('aria-label')).toBe('Light: To dark');
    press('t');
    expect(env.root.dataset.mode).toBe('dark');
    expect(saved).toEqual(['light', 'dark']);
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

  it('paints again when the system mode changes and stops after cleanup', () => {
    const { env, listeners } = fakeEnv(true);
    const node = button();
    const unbind = bind(node, env);
    expect(node.textContent).toBe('Light');
    expect(listeners.size).toBe(1);
    env.query = { ...env.query, matches: false };
    listeners.forEach((fn) => fn());
    expect(node.textContent).toBe('Dark');
    unbind();
    expect(listeners.size).toBe(0);
    press('t');
    node.click();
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
    const node = button();
    bind(node, env);
    node.click();
    expect(env.root.dataset.mode).toBe('light');
    env.storage = undefined;
    node.click();
    expect(env.root.dataset.mode).toBe('dark');
  });

  it('writes empty texts for a button with no texts', () => {
    const { env } = fakeEnv();
    const node = document.createElement('button');
    bind(node, env);
    expect(node.textContent).toBe('');
    expect(node.getAttribute('aria-label')).toBe(': ');
  });

  it('binds each switch of the page with one key listener', () => {
    const { env } = fakeEnv();
    const nodes = [button(), button()];
    bound.push(bindModeSwitches(document, env));
    expect(nodes.map((n) => n.textContent)).toEqual(['Dark', 'Dark']);
    nodes[0]?.click();
    expect(env.root.dataset.mode).toBe('light');
    expect(nodes.map((n) => n.textContent)).toEqual(['Light', 'Light']);
    press('t');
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

  it('lists the default shortcut in its keyboard data, and the key switches the mode', () => {
    expect(keyboard.map((entry) => entry.key)).toEqual(['Enter, Space', 'T']);
    const { env } = fakeEnv();
    bind(button(), env);
    press(SHORTCUT);
    expect(document.documentElement.dataset.mode).toBe('light');
  });

  it('switches the mode on the key of the shortcut prop and not on the default key', () => {
    const { env } = fakeEnv();
    const node = button();
    node.dataset.shortcut = 'k';
    bind(node, env);
    press('t');
    expect(document.documentElement.dataset.mode).toBeUndefined();
    press('k');
    expect(document.documentElement.dataset.mode).toBe('light');
  });
});
