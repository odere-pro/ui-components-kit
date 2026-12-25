import { compose } from '@odere-pro/ui-components-kit-core';
import type { View } from './app-data.ts';

export const SHOW = 'guide:show';
export const SHOWN = 'guide:shown';

const composerOf = (root: HTMLElement): HTMLElement => {
  const composer = root.querySelector<HTMLElement>('[data-ui-composer]');
  if (composer === null) throw new Error('The app screen has no Composer');
  return composer;
};

const viewOf = (root: HTMLElement): View => (root.dataset.guideApp === 'waits' ? 'waits' : 'works');

export const showView = (root: HTMLElement, view: View): void => {
  const composer = composerOf(root);
  root.dataset.guideApp = view;
  for (const part of root.querySelectorAll<HTMLElement>('[data-when]'))
    part.hidden = part.dataset.when !== view;
  compose.setWorking(composer, view === 'works' ? composer.dataset.workingText : undefined);
  root.dispatchEvent(new CustomEvent(SHOWN, { bubbles: true, detail: view }));
};

export const bindApp = (root: HTMLElement): (() => void) => {
  const composer = composerOf(root);
  const stopComposer = compose.bindComposer(composer);
  const onShow = (): void => showView(root, viewOf(root));
  const onStop = (): void => showView(root, 'waits');
  const onSend = (event: Event): void => {
    const question = root.querySelector('[data-guide-question]');
    if (question) question.textContent = (event as CustomEvent<{ text: string }>).detail.text;
    showView(root, 'works');
  };
  root.addEventListener(SHOW, onShow);
  composer.addEventListener('stop', onStop);
  composer.addEventListener('send', onSend);
  onShow();
  return () => {
    stopComposer();
    root.removeEventListener(SHOW, onShow);
    composer.removeEventListener('stop', onStop);
    composer.removeEventListener('send', onSend);
  };
};

export const bindApps = (scope: ParentNode): (() => void) => {
  const stops = [...scope.querySelectorAll<HTMLElement>('[data-guide-app]')].map(bindApp);
  return () => stops.forEach((stop) => stop());
};
