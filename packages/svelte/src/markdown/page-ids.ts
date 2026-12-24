import { getAbortSignal } from 'svelte';
import { createSubscriber } from 'svelte/reactivity';

type IdsOf = () => readonly string[];

export type TextOnPage = { usedBefore: () => ReadonlySet<string>; leave: () => void };

const requests = new WeakMap<AbortSignal, IdsOf[]>();
const inBrowser: IdsOf[] = [];
let tellTheOthers = (): void => undefined;

const watch = createSubscriber((update) => {
  tellTheOthers = update;
});

const textsOfPage = (): IdsOf[] => {
  if (typeof document !== 'undefined') return inBrowser;
  const request = getAbortSignal();
  const texts = requests.get(request) ?? [];
  requests.set(request, texts);
  return texts;
};

export const joinPage = (idsOf: IdsOf): TextOnPage => {
  const texts = textsOfPage();
  texts.push(idsOf);
  return {
    usedBefore: () => {
      watch();
      const earlier = texts.slice(0, Math.max(0, texts.indexOf(idsOf)));
      return new Set(earlier.flatMap((ids) => ids()));
    },
    leave: () => {
      texts.splice(texts.indexOf(idsOf), 1);
      tellTheOthers();
    },
  };
};
