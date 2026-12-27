import { useLayoutEffect, useRef, useState, type RefObject } from 'react';
import { flushSync } from 'react-dom';
import { copy, eventOf, isBlank, isChanged, isSame, nativesIn, type Native } from './values.ts';

export type ChangeEvent<E extends Native> = Event & { readonly target: E };

export type OnChange<T, E extends Native = HTMLInputElement> = (
  event: ChangeEvent<E>,
  value: T,
) => void;

export type Control<T> = {
  read: (root: HTMLElement) => T | undefined;
  show: (root: HTMLElement, next: T | undefined) => void;
  hearsPage?: boolean;
};

type Given<T, E extends Native> = {
  value: T | null | undefined;
  defaultValue: T | null | undefined;
  onChange: OnChange<T, E> | undefined;
};

type Start<T> = { given: T | undefined; first: T | undefined; isAsked: boolean };

const asked = <T>(start: Start<T>): Start<T> =>
  start.isAsked ? start : { ...start, isAsked: true };

const after = <T>({ first, isAsked }: Start<T>, given: T | undefined): Start<T> => ({
  given,
  first: isAsked ? first : given,
  isAsked: false,
});

export const useFormValue = <T, E extends Native>(
  root: RefObject<HTMLElement | null>,
  { value, defaultValue, onChange }: Given<T, E>,
  control: Control<T>,
): T | undefined => {
  const given = copy(value === undefined ? defaultValue : value);
  const isControlled = onChange !== undefined && value !== undefined;
  const [start, setStart] = useState<Start<T>>({ given, first: given, isAsked: false });
  const known = useRef(given);
  const isTouched = useRef(false);
  const latest = useRef({ given, isControlled, onChange });
  if (!isSame(start.given, given)) setStart(after(start, given));

  useLayoutEffect(() => {
    const before = latest.current;
    latest.current = { given, isControlled, onChange };
    const node = root.current;
    if (node === null || isSame(before.given, given)) return;
    const isKept =
      before.given === undefined ? isTouched.current : !isSame(known.current, before.given);
    if (!isControlled && !before.isControlled && isKept) return;
    known.current = given;
    if (!isSame(control.read(node), given)) control.show(node, given);
  });

  useLayoutEffect(() => {
    const node = root.current;
    if (node === null) return undefined;
    const page = node.ownerDocument;
    const heard = control.hearsPage === true ? page : node;
    const settle = (): void => {
      const now = latest.current;
      if (!now.isControlled) return;
      known.current = now.given;
      if (!isSame(control.read(node), now.given)) control.show(node, now.given);
    };
    const send = (event?: Event): void => {
      isTouched.current = event !== undefined;
      const next = control.read(node);
      if (isSame(known.current, next)) return;
      known.current = next;
      const now = latest.current;
      if (now.onChange && (now.isControlled || now.given === undefined)) setStart(asked);
      now.onChange?.(eventOf(node, event) as ChangeEvent<E>, next as T);
      queueMicrotask(settle);
    };
    const onReset = (event: Event): void => {
      if (nativesIn(node).some(({ form }) => form === event.target))
        setTimeout(() => flushSync(() => send()));
    };
    heard.addEventListener('input', send);
    heard.addEventListener('change', send);
    page.addEventListener('reset', onReset);
    if (nativesIn(node).some(isChanged)) send();
    return () => {
      heard.removeEventListener('input', send);
      heard.removeEventListener('change', send);
      page.removeEventListener('reset', onReset);
    };
  }, [root, control]);

  return isBlank(start.first) ? undefined : start.first;
};
