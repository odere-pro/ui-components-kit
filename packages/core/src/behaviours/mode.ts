import { bindEach, bindOnce } from './shared/bind.ts';
import { stopHeldKey } from './shared/held-key.ts';
import { dropMessage, say } from './shared/status.ts';

export type Mode = 'dark' | 'light';

export const MODE_KEY = 'odere-pro-mode';

export const SHORTCUT = 't';

export const keyboard = [
  { key: 'Enter, Space', does: 'Switches the mode on the focused button' },
  {
    key: SHORTCUT.toUpperCase(),
    does: 'Switches the mode while the ModeSwitch has the focus. The shortcut prop can set another key',
  },
];

export const prePaint = `try{var m=localStorage.getItem('${MODE_KEY}');if(m==='dark'||m==='light')document.documentElement.dataset.mode=m}catch(e){}`;

export type ModeEnv = {
  root: HTMLElement;
  query: Pick<MediaQueryList, 'matches' | 'addEventListener' | 'removeEventListener'>;
  storage: Pick<Storage, 'getItem' | 'setItem'> | undefined;
};

const FIELDS = 'input, textarea, select, [contenteditable]';

export const isMode = (value: unknown): value is Mode => value === 'dark' || value === 'light';

export const nextMode = (mode: Mode): Mode => (mode === 'dark' ? 'light' : 'dark');

export function currentMode(root: HTMLElement, prefersLight: boolean): Mode {
  const set = root.dataset.mode;
  if (isMode(set)) return set;
  return prefersLight ? 'light' : 'dark';
}

export const keyShortcuts = (shortcut: string | undefined): string =>
  (shortcut || SHORTCUT).toUpperCase();

export const modeName = (label: string, action: string): string => `${label}: ${action}`;

export function isShortcut(event: KeyboardEvent, key: string): boolean {
  if (event.altKey || event.ctrlKey || event.metaKey) return false;
  const target = event.target;
  if (target instanceof Element && target.closest(FIELDS)) return false;
  return event.key.toLowerCase() === key.toLowerCase();
}

export function restoreMode(env: Pick<ModeEnv, 'root' | 'storage'>): Mode | null {
  let stored: string | null;
  try {
    stored = env.storage?.getItem(MODE_KEY) ?? null;
  } catch {
    return null;
  }
  if (!isMode(stored)) return null;
  env.root.dataset.mode = stored;
  return stored;
}

function store(env: ModeEnv, mode: Mode): void {
  try {
    env.storage?.setItem(MODE_KEY, mode);
  } catch {
    return;
  }
}

export type ModeOptions = { frame?: (run: () => void) => void };

export function bindModeSwitch(
  root: HTMLElement,
  env: ModeEnv,
  { frame }: ModeOptions = {},
): () => void {
  return bindOnce(root, () => {
    const button = root.querySelector<HTMLButtonElement>('button');
    if (!button) return undefined;
    const data = button.dataset;
    const status = root.querySelector<HTMLElement>('[role="status"] > span');
    const shortcut = keyShortcuts(button.getAttribute('aria-keyshortcuts') ?? undefined);
    const mode = (): Mode => currentMode(env.root, env.query.matches);
    const paint = (): void => {
      const dark = mode() === 'dark';
      const shown = (dark ? data.dark : data.light) ?? '';
      button.textContent = shown;
      button.setAttribute('aria-label', modeName(shown, (dark ? data.toLight : data.toDark) ?? ''));
    };
    const toggle = (): void => {
      const next = nextMode(mode());
      env.root.dataset.mode = next;
      store(env, next);
      paint();
      say(status, data[next] ?? '', frame);
    };
    const onKey = (event: KeyboardEvent): void => {
      stopHeldKey(event);
      if (!event.repeat && isShortcut(event, shortcut)) toggle();
    };
    const pageMode = new MutationObserver(paint);
    pageMode.observe(env.root, { attributes: true, attributeFilter: ['data-mode'] });
    env.query.addEventListener('change', paint);
    button.addEventListener('click', toggle);
    button.addEventListener('keydown', onKey);
    paint();
    button.hidden = false;
    return () => {
      pageMode.disconnect();
      dropMessage(status);
      env.query.removeEventListener('change', paint);
      button.removeEventListener('click', toggle);
      button.removeEventListener('keydown', onKey);
      button.hidden = true;
    };
  });
}

export const bindModeSwitches = (
  scope: ParentNode,
  env: ModeEnv,
  options: ModeOptions = {},
): (() => void) => bindEach(scope, '[data-ui-mode]', (root) => bindModeSwitch(root, env, options));

function safeStorage(win: Window): Storage | undefined {
  try {
    return win.localStorage;
  } catch {
    return undefined;
  }
}

export const browserEnv = (win: Window): ModeEnv => ({
  root: win.document.documentElement,
  query: win.matchMedia('(prefers-color-scheme: light)'),
  storage: safeStorage(win),
});
