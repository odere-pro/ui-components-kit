import type { Bind, Stop } from '../../compositions/shared/bind-example.ts';

export const bindScreen =
  (bind: Bind) =>
  (root: HTMLElement): Stop =>
    bind(root.parentNode ?? root);
