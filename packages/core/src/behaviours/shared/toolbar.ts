import { stopHeldKey } from './held-key.ts';

type ToolbarSetup = {
  press: (button: HTMLElement, isFromField: boolean) => void;
  leave: () => void;
};

export type Toolbar = { pressNext: (step: 1 | -1) => void; focus: () => void; stop: () => void };

export function bindToolbar(bar: HTMLElement, { press, leave }: ToolbarSetup): Toolbar {
  const life = new AbortController();
  const { signal } = life;
  const buttons = [...bar.querySelectorAll<HTMLButtonElement>('button')];

  const stand = (at: HTMLElement): void =>
    buttons.forEach((button) => (button.tabIndex = button === at ? 0 : -1));

  const pressed = (): HTMLButtonElement | undefined =>
    buttons.find((button) => button.getAttribute('aria-pressed') === 'true');

  const turnOn = (next: HTMLButtonElement, isFromField: boolean): void => {
    for (const button of buttons) button.setAttribute('aria-pressed', String(button === next));
    stand(next);
    press(next, isFromField);
  };

  const target = (key: string, at: number): HTMLButtonElement | undefined => {
    if (key === 'Home') return buttons[0];
    if (key === 'End') return buttons.at(-1);
    if (key === 'ArrowRight') return buttons[(at + 1) % buttons.length];
    if (key === 'ArrowLeft') return buttons.at(at - 1);
    return undefined;
  };

  const onKey = (event: KeyboardEvent): void => {
    stopHeldKey(event);
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      return leave();
    }
    const next = target(event.key, buttons.indexOf(event.target as HTMLButtonElement));
    if (!next) return;
    event.preventDefault();
    stand(next);
    next.focus();
  };

  const onClick = (event: Event): void => turnOn(event.currentTarget as HTMLButtonElement, false);

  bar.addEventListener('keydown', onKey, { signal });
  for (const button of buttons) button.addEventListener('click', onClick, { signal });
  const on = pressed();
  if (on) stand(on);
  return {
    pressNext: (step) => {
      const from = pressed();
      const next = buttons.at(((from ? buttons.indexOf(from) : 0) + step) % buttons.length);
      if (next) turnOn(next, true);
    },
    focus: () => {
      const to = pressed();
      if (!to) return;
      stand(to);
      to.focus();
    },
    stop: () => life.abort(),
  };
}
