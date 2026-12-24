import type { WhileShown } from '../while-shown.ts';

type Shown = { start: () => () => void; stop: (() => void) | undefined };

const shown = new Set<Shown>();

export const stopShown = (): void => {
  for (const part of shown) {
    part.stop?.();
    part.stop = undefined;
  }
};

export const startShown = (): void => {
  for (const part of shown) part.stop ??= part.start();
};

export const whileShown: WhileShown = (bind) => (root) => {
  const part: Shown = { start: () => bind(root), stop: bind(root) };
  shown.add(part);
  return () => {
    shown.delete(part);
    part.stop?.();
  };
};
