import { reviewFlow, taskReview } from '@odere-pro/ui-components-kit-core';
import { bindAuraExample } from './aura.ts';
import { bindLogToggle } from '../../../compositions/shared/log-toggle.ts';

const bindReview = (root: HTMLElement): (() => void) => {
  const panel = root.querySelector<HTMLElement>('[data-review-panel]');
  const note = root.querySelector<HTMLElement>('[data-review-closed]');
  const show = (open: boolean): void => {
    if (panel) panel.hidden = !open;
    if (note) note.hidden = open;
  };
  const onReview = (): void => {
    show(true);
    panel?.querySelector('h3')?.focus();
  };
  const onFile = (event: Event): void => {
    const { file } = (event as CustomEvent<{ file: string }>).detail;
    for (const part of root.querySelectorAll<HTMLElement>('[data-file]'))
      part.hidden = part.dataset.file !== file;
  };
  show(false);
  root.addEventListener('review', onReview);
  root.addEventListener('showFile', onFile);
  const stops = [taskReview.bindTaskCards(root), reviewFlow.bindReviewPanels(root)];
  return () => {
    show(true);
    if (note) note.hidden = true;
    root.removeEventListener('review', onReview);
    root.removeEventListener('showFile', onFile);
    stops.forEach((stop) => stop());
  };
};

const bindEach = (
  scope: ParentNode,
  selector: string,
  bind: (root: HTMLElement) => () => void,
): (() => void)[] =>
  [...scope.querySelectorAll<HTMLElement>(selector)]
    .filter((root) => root.dataset.exampleBound === undefined)
    .map((root) => {
      root.dataset.exampleBound = '';
      const stop = bind(root);
      return () => {
        stop();
        delete root.dataset.exampleBound;
      };
    });

export const bindAgentParts = (scope: ParentNode): (() => void) => {
  const stops = [
    ...bindEach(scope, '[data-review-example]', bindReview),
    ...bindEach(scope, '[data-log-example]', bindLogToggle),
    ...bindEach(scope, '[data-aura-example]', bindAuraExample),
  ];
  return () => stops.forEach((stop) => stop());
};
