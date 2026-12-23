import { groundOf, solidOf, type Look } from './tokens.ts';
import { inkWithRatio, ratioText, verdictOf, type Use } from './contrast.ts';
import { contrastRatio } from '../../../../tokens/src/contrast.ts';
import { watchLook } from './live.ts';

const write = (root: HTMLElement, name: string, text: string): void => {
  const place = root.querySelector(`[data-kit-${name}]`);
  if (place === null) throw new Error(`The contrast row has no place for ${name}`);
  place.textContent = text;
};

export const bindContrastRow = (root: HTMLElement): (() => void) => {
  const { kitContrast: text = '', ground = '', use = 'text' } = root.dataset;
  return watchLook(root, (look: Look) => {
    const verdict = verdictOf(text, ground, use as Use, look);
    write(root, 'ratio', verdict.ratio);
    write(root, 'codes', `${solidOf(text, ground, look)} on ${groundOf(ground, look)}`);
    for (const result of root.querySelectorAll<HTMLElement>('[data-kit-result]'))
      result.hidden = (result.dataset.kitResult === 'pass') !== verdict.pass;
  });
};

export const bindContrastStep = (root: HTMLElement): (() => void) => {
  const target = Number(root.dataset.kitStep);
  return watchLook(root, (look: Look) => {
    const ink = inkWithRatio(target, look);
    root.style.setProperty('--kit-step', ink);
    write(root, 'ratio', ratioText(contrastRatio(ink, groundOf('color.page', look))));
  });
};
