import { stopComponentScripts } from './component-scripts.ts';

export const holdLiveScreens = (canvas: HTMLElement): void => {
  if (import.meta.env.VITE_STORY_MODE === undefined) return;
  stopComponentScripts();
  for (const screen of canvas.querySelectorAll<HTMLElement>('[data-live-screen]')) {
    screen.dataset.liveBound = '';
    screen.querySelector('iframe')?.removeAttribute('src');
  }
};
