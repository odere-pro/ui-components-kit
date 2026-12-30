import { bindEach, bindOnce } from './shared/bind.ts';
import { stopHeldKey } from './shared/held-key.ts';
import { onPageReturn, type PageEvents } from './shared/page-return.ts';
import { browserStorage, readStored, writeStored, type Store } from './shared/storage.ts';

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
  storage: Store | undefined;
  page?: PageEvents;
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

export function isShortcut(event: KeyboardEvent, key: string): boolean {
  if (event.altKey || event.ctrlKey || event.metaKey) return false;
  const target = event.target;
  if (target instanceof Element && target.closest(FIELDS)) return false;
  return event.key.toLowerCase() === key.toLowerCase();
}

export function restoreMode(env: Pick<ModeEnv, 'root' | 'storage'>): Mode | null {
  const stored = readStored(env.storage, MODE_KEY);
  if (!isMode(stored)) return null;
  env.root.dataset.mode = stored;
  return stored;
}

export function bindModeSwitch(root: HTMLElement, env: ModeEnv): () => void {
  return bindOnce(root, () => {
    const button = root.querySelector<HTMLButtonElement>('button');
    if (!button) return undefined;
    const shortcut = keyShortcuts(button.getAttribute('aria-keyshortcuts') ?? undefined);
    const mode = (): Mode => currentMode(env.root, env.query.matches);
    const paint = (): void => button.setAttribute('aria-pressed', String(mode() === 'dark'));
    const toggle = (): void => {
      const next = nextMode(mode());
      env.root.dataset.mode = next;
      writeStored(env.storage, MODE_KEY, next);
      paint();
    };
    const onKey = (event: KeyboardEvent): void => {
      stopHeldKey(event);
      if (!event.repeat && isShortcut(event, shortcut)) toggle();
    };
    const showStored = (): void => {
      restoreMode(env);
    };
    const onStore = ({ key }: StorageEvent): void => {
      if (key === MODE_KEY) showStored();
    };
    const pageMode = new MutationObserver(paint);
    pageMode.observe(env.root, { attributes: true, attributeFilter: ['data-mode'] });
    env.query.addEventListener('change', paint);
    env.page?.addEventListener('storage', onStore);
    const stopReturn = onPageReturn(env.page, showStored);
    button.addEventListener('click', toggle);
    button.addEventListener('keydown', onKey);
    paint();
    button.hidden = false;
    return () => {
      pageMode.disconnect();
      env.query.removeEventListener('change', paint);
      env.page?.removeEventListener('storage', onStore);
      stopReturn();
      button.removeEventListener('click', toggle);
      button.removeEventListener('keydown', onKey);
      button.hidden = true;
    };
  });
}

export const bindModeSwitches = (scope: ParentNode, env: ModeEnv): (() => void) =>
  bindEach(scope, '[data-ui-mode]', (root) => bindModeSwitch(root, env));

export const browserEnv = (win: Window): ModeEnv => ({
  root: win.document.documentElement,
  query: win.matchMedia('(prefers-color-scheme: light)'),
  storage: browserStorage(win),
  page: win,
});
