export type ScrollTarget = {
  aim: (address: string) => void;
  read: () => HTMLElement | undefined;
  settle: () => void;
};

const NEAR = 1;

const pixels = (value: string): number => Number.parseFloat(value) || 0;

const scrollRoom = (win: Window): number =>
  win.document.documentElement.scrollHeight - win.innerHeight;

const roomBelow = (win: Window): number => scrollRoom(win) - win.scrollY;

export const atPageEnd = (win: Window): boolean => scrollRoom(win) > NEAR && roomBelow(win) <= NEAR;

export const targetOf = (page: Document, address: string): HTMLElement | undefined => {
  try {
    const id = decodeURIComponent(new URL(address).hash.slice(1));
    return page.getElementById(id) ?? undefined;
  } catch {
    return undefined;
  }
};

const distanceTo = (node: HTMLElement, win: Window): number => {
  const space =
    pixels(win.getComputedStyle(node).scrollMarginTop) +
    pixels(win.getComputedStyle(win.document.documentElement).scrollPaddingTop);
  const way = node.getBoundingClientRect().top - space;
  return Math.abs(Math.max(-win.scrollY, Math.min(way, Math.max(0, roomBelow(win)))));
};

export const scrollTarget = (win: Window): ScrollTarget => {
  let target: HTMLElement | undefined;
  let reached = false;
  const read = (): HTMLElement | undefined => {
    if (target === undefined) return undefined;
    const near = distanceTo(target, win) <= NEAR;
    if (reached && !near) target = undefined;
    reached = near;
    return reached ? target : undefined;
  };
  return {
    aim: (address) => {
      target = targetOf(win.document, address);
      reached = false;
    },
    read,
    settle: () => {
      if (read() === undefined) target = undefined;
    },
  };
};
