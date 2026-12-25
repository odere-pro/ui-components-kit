import { copy } from '@odere-pro/ui-components-kit-core';
import { colourOf, inkOn, solidOf, type Look } from './tokens.ts';
import { watchLook } from './live.ts';

const within = (root: HTMLElement, selector: string): HTMLElement => {
  const found = root.querySelector<HTMLElement>(selector);
  if (found === null) throw new Error(`The swatch has no ${selector}`);
  return found;
};

export const bindSwatch = (
  root: HTMLElement,
  writer: copy.TextWriter | undefined,
  options: copy.CopyOptions,
): (() => void) => {
  const { kitSwatch: token = '' } = root.dataset;
  const code = within(root, '[data-kit-code]');
  const button = within(code, 'button');
  const label = within(code, '[data-ui-copy-label]');
  const source = root.ownerDocument.createElement('pre');
  source.hidden = true;
  code.append(source);
  const show = (look: Look): void => {
    const value = colourOf(token, look);
    code.style.setProperty('--kit-on-fill', inkOn(solidOf(token, 'page', look), look));
    source.textContent = value;
    button.dataset.label = value;
    if (button.dataset.state === undefined) label.textContent = value;
  };
  const stopWatch = watchLook(root, show);
  const stopCopy = copy.bindCopy(code, writer, options);
  return () => {
    stopWatch();
    stopCopy();
    source.remove();
  };
};
