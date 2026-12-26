import { sideColumns } from '@odere-pro/ui-components-kit-core';

const PAGE_STATE = ['style', 'data-left-collapsed', 'data-right-collapsed'];
const stops: (() => void)[] = [];

export const sideWidth = (share: number): number => 178 + 199 * share;

export const keepSides = (): (() => void) => {
  const page = document.documentElement;
  const before = PAGE_STATE.map((name) => [name, page.getAttribute(name)] as const);
  return () => {
    stops.splice(0).forEach((stop) => stop());
    for (const [name, value] of before)
      if (value === null) page.removeAttribute(name);
      else page.setAttribute(name, value);
  };
};

export const startSideControls = (canvas: HTMLElement): Map<string, string> => {
  const saved = new Map<string, string>();
  stops.push(
    sideColumns.bindFrames(canvas, {
      root: document.documentElement,
      storage: {
        getItem: (key) => saved.get(key) ?? null,
        setItem: (key, value) => void saved.set(key, value),
      },
    }),
  );
  return saved;
};
