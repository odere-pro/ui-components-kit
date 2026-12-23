import { cssName, colourOf, allLooks, type Look } from './tokens.ts';

const PROBES = ['color.page', 'color.seal', 'color.text'] as const;

const sixDigits = (value: string): string => {
  const hex = value.trim().toUpperCase();
  return hex.length === 4 ? `#${[...hex.slice(1)].map((digit) => digit + digit).join('')}` : hex;
};

export const lookOf = (element: Element): Look => {
  const style = getComputedStyle(element);
  const shown = PROBES.map((path) => sixDigits(style.getPropertyValue(cssName(path))));
  const look = allLooks.find((each) =>
    PROBES.every((path, index) => colourOf(path, each) === shown[index]),
  );
  if (look === undefined) throw new Error(`No look of the tokens has ${shown.join(', ')}`);
  return look;
};

export const watchLook = (root: HTMLElement, show: (look: Look) => void): (() => void) => {
  const page = root.ownerDocument;
  let last: Look | undefined;
  const update = (): void => {
    if (!root.isConnected) {
      stop();
      return;
    }
    const look = lookOf(root);
    if (look === last) return;
    last = look;
    show(look);
  };
  const observer = new MutationObserver(update);
  const stop = (): void => observer.disconnect();
  observer.observe(page.documentElement, {
    attributes: true,
    attributeFilter: ['data-mode'],
    subtree: true,
  });
  observer.observe(page.head, { childList: true });
  update();
  return stop;
};
