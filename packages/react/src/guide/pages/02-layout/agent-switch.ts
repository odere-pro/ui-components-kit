import type { View } from './app-data.ts';
import { SHOW, SHOWN } from './app-view.ts';
import { LOADED } from './live-screen.ts';

const isView = (value: string | undefined): value is View => value === 'works' || value === 'waits';

const appsIn = (root: HTMLElement): HTMLElement[] =>
  [...root.querySelectorAll('iframe')].flatMap((frame) => [
    ...(frame.contentDocument?.querySelectorAll<HTMLElement>('[data-guide-app]') ?? []),
  ]);

export const bindSwitch = (root: HTMLElement): (() => void) => {
  const buttons = [...root.querySelectorAll<HTMLButtonElement>('button[data-value]')];
  let view: View = 'works';
  const heard = new WeakSet<HTMLElement>();
  const press = (): void => {
    for (const button of buttons)
      button.setAttribute('aria-pressed', String(button.dataset.value === view));
  };
  const show = (): void => {
    press();
    for (const app of appsIn(root))
      if (app.dataset.guideApp !== view) {
        app.dataset.guideApp = view;
        app.dispatchEvent(new Event(SHOW));
      }
  };
  const onShown = (event: Event): void => {
    const next = (event as CustomEvent<View>).detail;
    if (next === view) return;
    view = next;
    show();
  };
  const onLoaded = (): void => {
    for (const app of appsIn(root)) {
      if (heard.has(app)) continue;
      heard.add(app);
      app.addEventListener(SHOWN, onShown);
    }
    show();
  };
  const onClick = (event: Event): void => {
    const value = (event.target as Element).closest<HTMLElement>('button[data-value]')?.dataset
      .value;
    if (!isView(value)) return;
    view = value;
    show();
  };
  root.addEventListener(LOADED, onLoaded);
  root.addEventListener('click', onClick);
  onLoaded();
  return () => {
    root.removeEventListener(LOADED, onLoaded);
    root.removeEventListener('click', onClick);
    for (const app of appsIn(root)) app.removeEventListener(SHOWN, onShown);
  };
};

export const bindSwitches = (scope: ParentNode): (() => void) => {
  const stops = [...scope.querySelectorAll<HTMLElement>('[data-agent-switch]')].map(bindSwitch);
  return () => stops.forEach((stop) => stop());
};
