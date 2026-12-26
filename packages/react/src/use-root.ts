import { useCallback, useLayoutEffect, useRef, type Ref, type RefObject } from 'react';
import { bindShown, type Bind } from './while-shown.ts';

type Root<T extends HTMLElement> = {
  root: RefObject<T | null>;
  ref: (node: T) => () => void;
};

const giveTo = <T>(page: Ref<T> | undefined, node: T): (() => void) => {
  if (typeof page === 'function') {
    const stop = page(node);
    return typeof stop === 'function' ? stop : () => void page(null);
  }
  if (!page) return () => undefined;
  page.current = node;
  return () => {
    page.current = null;
  };
};

export const useRoot = <T extends HTMLElement>(page?: Ref<T>): Root<T> => {
  const root = useRef<T>(null);
  const ref = useCallback(
    (node: T) => {
      root.current = node;
      const stop = giveTo(page, node);
      return () => {
        root.current = null;
        stop();
      };
    },
    [page],
  );
  return { root, ref };
};

export const useShown = <T extends HTMLElement>(
  root: RefObject<T | null>,
  bind: Bind<T>,
  again?: string,
): void => {
  const focused = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const node = root.current;
    if (node === null) return undefined;
    const stop = bindShown(bind, node);
    const { activeElement, body } = node.ownerDocument;
    const isFree = activeElement === null || activeElement === body;
    if (isFree && focused.current?.isConnected) focused.current.focus({ preventScroll: true });
    focused.current = null;
    return () => {
      const holder = node.ownerDocument.activeElement;
      focused.current = holder instanceof HTMLElement && node.contains(holder) ? holder : null;
      stop();
    };
  }, [root, bind, again]);
};
