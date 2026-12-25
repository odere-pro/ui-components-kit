import { tick, untrack } from 'svelte';
import { hasFocus } from './focus.ts';

type Part = {
  change: () => string;
  root: () => HTMLElement | undefined;
  isDecidedByUser: (root: HTMLElement) => boolean;
};

export const roundOf = ({ change, root, isDecidedByUser }: Part): { readonly count: number } => {
  let count = $state(0);
  let last = untrack(change);
  $effect.pre(() => {
    const [before, now] = [last, change()];
    last = now;
    untrack(() => {
      const old = root();
      if (!old || before === now || !isDecidedByUser(old)) return;
      const held = hasFocus(old);
      count += 1;
      if (held) void tick().then(() => root()?.querySelector('h3')?.focus());
    });
  });
  return {
    get count() {
      return count;
    },
  };
};
