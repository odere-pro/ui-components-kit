import { nextFrame } from './frame.ts';
import { bindEach, bindOnce } from './shared/bind.ts';
import { describeControl, filledIn } from './shared/control-message.ts';

const PARTS = [
  'field',
  'text-area',
  'slider',
  'select',
  'multi-select',
  'autocomplete',
  'option-group',
  'checkbox-group',
]
  .map((name) => `.ui-${name}`)
  .join();

type Owner = { readonly take: () => void; readonly giveBack: () => void };

const textOf = (line: HTMLElement): Element => line.querySelector(':scope > span') ?? line;

const write = (line: HTMLElement, text: string): void => {
  textOf(line).textContent = text;
  line.hidden = text === '';
  if (line.parentElement) describeControl(line.parentElement);
};

export function followLine(line: HTMLElement, { take, giveBack }: Owner): () => void {
  const root = line.parentElement;
  if (!root) return () => undefined;
  const page = root.ownerDocument;
  const onReset = (event: Event): void => {
    const controls = [...root.querySelectorAll<HTMLInputElement>('input, textarea, select')];
    if (!controls.some(({ form }) => form === event.target)) return;
    nextFrame(() => {
      if (!event.defaultPrevented) giveBack();
    });
  };
  describeControl(root);
  root.addEventListener('input', take);
  root.addEventListener('change', take);
  page.addEventListener('reset', onReset);
  return () => {
    root.removeEventListener('input', take);
    root.removeEventListener('change', take);
    page.removeEventListener('reset', onReset);
  };
}

export function bindFilledLine(line: HTMLElement): () => void {
  return bindOnce(line, () => {
    const first = textOf(line).textContent ?? '';
    return followLine(line, {
      take: () => write(line, ''),
      giveBack: () => write(line, first),
    });
  });
}

export const bindFilledLines = (scope: ParentNode): (() => void) =>
  bindEach(scope, '[data-part="filled"]', bindFilledLine);

export function setFilled(control: Element, text?: string): void {
  const root = control.closest<HTMLElement>(PARTS);
  const line = root && filledIn(root);
  const given = text?.trim() ?? '';
  if (line) return write(line, given);
  if (given === '') return;
  throw new Error(
    root
      ? 'setFilled: the form part has no place for the line. Give it the prop filledLabel with an empty text'
      : 'setFilled: the element is in no form part that shows who filled it',
  );
}
