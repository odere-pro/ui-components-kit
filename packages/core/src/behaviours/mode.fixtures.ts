import { bindModeSwitches, type ModeEnv } from './mode.ts';

type Listener = () => void;

export const bound: (() => void)[] = [];
export const bind = (env: ModeEnv) => {
  const stop = bindModeSwitches(document, env);
  bound.push(stop);
  return stop;
};

export function fakeEnv(prefersLight = false) {
  const listeners = new Set<Listener>();
  const saved: string[] = [];
  const env: ModeEnv = {
    root: document.documentElement,
    query: {
      matches: prefersLight,
      addEventListener: (_: string, fn: Listener) => listeners.add(fn),
      removeEventListener: (_: string, fn: Listener) => listeners.delete(fn),
    } as unknown as ModeEnv['query'],
    page: window,
    storage: {
      getItem: () => saved.at(-1) ?? null,
      setItem: (_: string, value: string) => void saved.push(value),
    },
  };
  return { env, listeners, saved };
}

export function modeSwitch(shortcut = 'T') {
  const root = document.createElement('span');
  root.dataset.uiMode = '';
  root.innerHTML = `<button type="button" hidden aria-pressed="true" aria-keyshortcuts="${shortcut}">Dark mode</button>`;
  document.body.append(root);
  return root.querySelector('button') as HTMLButtonElement;
}

export const pressed = (button: HTMLElement): string | null => button.getAttribute('aria-pressed');

export const press = (key: string, target: EventTarget, init: KeyboardEventInit = {}) =>
  target.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, ...init }));
