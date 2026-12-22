import { bindModeSwitches, type ModeEnv } from './mode.ts';

type Listener = () => void;

export const frames: (() => void)[] = [];
export const frame = (run: () => void): void => void frames.push(run);
export const nextFrame = (): void => frames.splice(0).forEach((run) => run());

export const bound: (() => void)[] = [];
export const bind = (env: ModeEnv) => {
  const stop = bindModeSwitches(document, env, { frame });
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
  root.innerHTML = `<button type="button" hidden data-dark="Dark" data-light="Light" data-to-dark="To dark" data-to-light="To light" aria-keyshortcuts="${shortcut}">Dark</button><span role="status"><span></span></span>`;
  document.body.append(root);
  return {
    button: root.querySelector('button') as HTMLButtonElement,
    status: root.querySelector('[role="status"] > span') as HTMLElement,
  };
}

export const press = (key: string, target: EventTarget, init: KeyboardEventInit = {}) =>
  target.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, ...init }));
