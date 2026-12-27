import { tick, untrack } from 'svelte';
import type { Attachment } from 'svelte/attachments';

type Prop<T> = {
  given: () => T | null | undefined;
  held: () => T | null | undefined;
  write: (next: T | undefined) => void;
};

export type Control<T> = {
  read: (root: HTMLElement) => T | undefined;
  show: (root: HTMLElement, next: T | undefined) => void;
  hearsPage?: boolean;
};

export type TwoWay<T> = { readonly start: T | undefined; follow: Attachment<HTMLElement> };

const copy = <T>(value: T | null | undefined): T | undefined => {
  if (Array.isArray(value)) return [...value] as T;
  return value === null || typeof value === 'object' || Number.isNaN(value) ? undefined : value;
};

const isBlank = (value: unknown): boolean =>
  typeof value === 'string' ? value.trim() === '' : Array.isArray(value) && value.length === 0;

const isSame = (one: unknown, other: unknown): boolean =>
  Array.isArray(one) && Array.isArray(other)
    ? one.length === other.length && one.every((item, i) => item === other[i])
    : one === other;

type Native = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

const nativesIn = (root: HTMLElement): Native[] => [
  ...root.querySelectorAll<Native>('input, textarea, select'),
];

const isChanged = (control: Native): boolean => {
  if (control instanceof HTMLSelectElement)
    return [...control.options].some(
      (option) => option.matches(':checked') !== option.defaultSelected,
    );
  return control instanceof HTMLInputElement && /^(checkbox|radio)$/.test(control.type)
    ? control.checked !== control.defaultChecked
    : control.value !== control.defaultValue;
};

export const twoWay = <T>(prop: Prop<T>, { read, show, hearsPage }: Control<T>): TwoWay<T> => {
  let isBound = false;
  let first = copy(prop.given());
  let echo: { value: T | undefined } | undefined;

  const start = $derived.by(() => {
    const now = copy(prop.given());
    if (echo && isSame(now, echo.value)) return first;
    echo = undefined;
    first = now;
    return first;
  });

  const showGiven = (root: HTMLElement, given: T | undefined): void => {
    if (isBound && !isSame(read(root), given)) show(root, given);
  };

  const send = (root: HTMLElement): void => {
    const before = copy(prop.given());
    const next = read(root);
    if (isSame(before, next)) return;
    prop.held();
    prop.write(next);
    const after = copy(prop.given());
    isBound = isSame(copy(prop.held()), after);
    echo = { value: after };
    void tick().then(() => showGiven(root, copy(prop.given())));
  };

  const follow = (root: HTMLElement) =>
    untrack(() => {
      const page = root.ownerDocument;
      const heard = hearsPage === true ? page : root;
      const onChange = (): void => send(root);
      const onReset = (event: Event): void => {
        if (nativesIn(root).some(({ form }) => form === event.target)) setTimeout(onChange);
      };
      heard.addEventListener('input', onChange);
      heard.addEventListener('change', onChange);
      page.addEventListener('reset', onReset);
      if (nativesIn(root).some(isChanged)) send(root);
      $effect(() => {
        const given = copy(prop.given());
        untrack(() => showGiven(root, given));
      });
      return () => {
        heard.removeEventListener('input', onChange);
        heard.removeEventListener('change', onChange);
        page.removeEventListener('reset', onReset);
      };
    });

  return {
    get start() {
      return isBlank(start) ? undefined : start;
    },
    follow,
  };
};
