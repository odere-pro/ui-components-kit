import { bindAgentField } from './agent-fill.ts';
import { bindPressedButtons } from './pressed.ts';
import { bindForm, type Answer } from './form.ts';

export type FormOptions = { answer?: Answer; wait?: number };

const bindEach = (
  scope: ParentNode,
  selector: string,
  bind: (root: HTMLElement) => () => void,
): (() => void)[] =>
  [...scope.querySelectorAll<HTMLElement>(selector)]
    .filter((root) => root.dataset.formBound === undefined)
    .map((root) => {
      root.dataset.formBound = '';
      const stop = bind(root);
      return () => {
        stop();
        delete root.dataset.formBound;
      };
    });

export const bindForms = (scope: ParentNode, { answer, wait }: FormOptions = {}): (() => void) => {
  const stops = [
    ...bindEach(scope, '[data-guide-form]', (root) => bindForm(root, answer)),
    ...bindEach(scope, '[data-agent-field]', (root) => bindAgentField(root, wait)),
    ...bindEach(scope, '[data-choice-buttons]', bindPressedButtons),
  ];
  return () => stops.forEach((stop) => stop());
};
