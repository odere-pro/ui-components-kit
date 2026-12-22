import { nextFrame } from './frame.ts';

export type Mode = 'dark' | 'light';

export const MODE_KEY = 'mode';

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

type Part = {
  node: HTMLElement;
  button: HTMLButtonElement;
  status: HTMLElement | null;
  onKey: (e: KeyboardEvent) => void;
};

export function bindModeSwitches(
  root: ParentNode,
  env: ModeEnv,
  { frame = nextFrame }: ModeOptions = {},
): () => void {
  const mode = (): Mode => currentMode(env.root, env.query.matches);
  const parts: Part[] = [];
  const paint = (): void => {
    const dark = mode() === 'dark';
    parts.forEach(({ button }) => {
      const data = button.dataset;
      const shown = (dark ? data.dark : data.light) ?? '';
      button.textContent = shown;
      button.setAttribute('aria-label', modeName(shown, (dark ? data.toLight : data.toDark) ?? ''));
    });
  };
  const toggle = (part: Part): void => {
    const next = nextMode(mode());
    env.root.dataset.mode = next;
    store(env, next);
    paint();
    const { status } = part;
    if (!status) return;
    status.textContent = '';
    frame(() => {
      status.textContent = part.button.dataset[next] ?? '';
    });
  };
  root.querySelectorAll<HTMLElement>('[data-ui-mode]').forEach((node) => {
    const button = node.querySelector<HTMLButtonElement>('button');
    if (!button || node.dataset.uiBound !== undefined) return;
    node.dataset.uiBound = '';
    const shortcut = keyShortcuts(
      button.getAttribute('aria-keyshortcuts') ?? undefined,
    ).toLowerCase();
    const part: Part = {
      node,
      button,
      status: node.querySelector<HTMLElement>('[role="status"] > span'),
      onKey: (event) => {
        if (event.repeat) {
          if (event.key === 'Enter' || event.key === ' ') event.preventDefault();
          return;
        }
        if (isShortcut(event, shortcut)) toggle(part);
      },
    };
    parts.push(part);
  });
  const onClick = (event: Event): void => {
    const part = parts.find(({ button }) => button === event.currentTarget);
    if (part) toggle(part);
  };
  parts.forEach(({ button, onKey }) => {
    button.addEventListener('click', onClick);
    button.addEventListener('keydown', onKey);
    button.hidden = false;
  });
  env.query.addEventListener('change', paint);
  paint();
  return () => {
    parts.forEach(({ node, button, onKey }) => {
      button.removeEventListener('click', onClick);
      button.removeEventListener('keydown', onKey);
      delete node.dataset.uiBound;
    });
    env.query.removeEventListener('change', paint);
  };
}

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
