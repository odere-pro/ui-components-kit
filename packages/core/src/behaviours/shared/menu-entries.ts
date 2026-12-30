import { stopHeldKey } from './held-key.ts';

type EntriesSetup = { list: HTMLElement; leave: () => void; choose: (value: string) => void };

export type MenuEntries = { focus: (from: 'first' | 'last') => void; stop: () => void };

const ENTRY = '[role^="menuitem"]';

export function bindMenuEntries({ list, leave, choose }: EntriesSetup): MenuEntries {
  const entries = (): HTMLButtonElement[] => [...list.querySelectorAll<HTMLButtonElement>(ENTRY)];

  const target = (key: string): HTMLButtonElement | undefined => {
    const all = entries();
    const at = all.indexOf(list.ownerDocument.activeElement as HTMLButtonElement);
    if (key === 'Home') return all[0];
    if (key === 'End') return all.at(-1);
    if (key === 'ArrowDown') return all[(at + 1) % all.length];
    if (key === 'ArrowUp') return all.at(at <= 0 ? -1 : at - 1);
    if (key.length !== 1 || key === ' ') return undefined;
    const letter = key.toLocaleLowerCase();
    return [...all.slice(at + 1), ...all.slice(0, at + 1)].find((entry) =>
      (entry.textContent ?? '').trim().toLocaleLowerCase().startsWith(letter),
    );
  };

  const onKey = (event: KeyboardEvent): void => {
    stopHeldKey(event);
    if (event.key === 'Tab') return leave();
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      return leave();
    }
    const entry = target(event.key);
    if (!entry) return;
    event.preventDefault();
    entry.focus();
  };

  const onClick = (event: Event): void => {
    const entry =
      event.target instanceof Element ? event.target.closest<HTMLButtonElement>(ENTRY) : null;
    if (!entry || entry.getAttribute('aria-disabled') === 'true') return;
    choose(entry.dataset.value ?? '');
  };

  list.addEventListener('click', onClick);
  list.addEventListener('keydown', onKey);
  return {
    focus: (from) =>
      entries()
        .at(from === 'first' ? 0 : -1)
        ?.focus({ preventScroll: true }),
    stop: () => {
      list.removeEventListener('click', onClick);
      list.removeEventListener('keydown', onKey);
    },
  };
}
