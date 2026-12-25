import { toastMessages } from '@odere-pro/ui-components-kit-core';

const SHOWN_FOR = 700;

type Player = (box: HTMLElement) => void | (() => void);

export const replay = (box: HTMLElement): void => {
  box.dataset.still = '';
  void box.offsetWidth;
  delete box.dataset.still;
};

const players: Readonly<Record<string, Player>> = {
  hover: (box) => {
    box.dataset.show = 'hover';
    const timer = setTimeout(() => delete box.dataset.show, SHOWN_FOR);
    return () => {
      clearTimeout(timer);
      delete box.dataset.show;
    };
  },
  toast: (box) => {
    const toast = box.querySelector<HTMLElement>('[data-ui-toast]');
    if (toast === null) return;
    if (toast.dataset.open === undefined)
      toastMessages.showToast(toast, { message: toast.dataset.message ?? '' });
    replay(box);
  },
  working: replay,
  scroll: (box) => {
    const list = box.querySelector<HTMLElement>('[data-scroll]');
    if (list === null) return;
    const isAtStart = list.scrollTop < list.clientHeight;
    list.scrollTo({ top: isAtStart ? list.scrollHeight : 0 });
  },
};

const bindDemo = (demo: HTMLElement, on: { signal: AbortSignal }): void => {
  const box = demo.querySelector<HTMLElement>('[data-motion-box]');
  const button = demo.querySelector<HTMLButtonElement>('[data-motion-play] button');
  const play = players[demo.dataset.motion ?? ''];
  if (box === null || button === null || play === undefined) return;
  let stop: void | (() => void);
  button.addEventListener(
    'click',
    () => {
      stop?.();
      stop = play(box);
    },
    on,
  );
  on.signal.addEventListener('abort', () => stop?.());
};

export const bindMotion = (root: HTMLElement): (() => void) => {
  const abort = new AbortController();
  const on = { signal: abort.signal };
  const toggle = root.querySelector<HTMLInputElement>('[data-motion-reduced] input');
  const reduce = (): void => {
    root.toggleAttribute('data-reduced', toggle?.checked === true);
  };
  toggle?.addEventListener('change', reduce, on);
  for (const demo of root.querySelectorAll<HTMLElement>('[data-motion]')) bindDemo(demo, on);
  reduce();
  root.dataset.ready = '';
  return () => {
    abort.abort();
    delete root.dataset.ready;
  };
};
