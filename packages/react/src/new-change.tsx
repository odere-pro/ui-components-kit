import { Component, useState, type ReactElement, type RefObject } from 'react';
import { hasFocus } from './focus.ts';

type BeforeChangeProps<Now, Seen> = {
  now: Now;
  look: (before: Now, now: Now) => Seen | null;
  then: (seen: Seen) => void;
};

export class BeforeChange<Now, Seen> extends Component<
  BeforeChangeProps<Now, Seen>,
  object,
  Seen | null
> {
  override getSnapshotBeforeUpdate(before: BeforeChangeProps<Now, Seen>): Seen | null {
    return this.props.look(before.now, this.props.now);
  }

  override componentDidUpdate(_props: unknown, _state: unknown, seen?: Seen | null): void {
    if (seen !== null && seen !== undefined) this.props.then(seen);
  }

  override render(): null {
    return null;
  }
}

export const useRound = (
  root: RefObject<HTMLElement | null>,
  change: string,
  isDecidedByUser: (root: HTMLElement) => boolean,
): { count: number; watch: ReactElement } => {
  const [count, setCount] = useState(0);
  const watch = (
    <>
      <BeforeChange
        now={change}
        look={(before, now) => {
          const old = root.current;
          return before !== now && old !== null && isDecidedByUser(old) ? true : null;
        }}
        then={() => setCount((last) => last + 1)}
      />
      <BeforeChange
        now={count}
        look={(before, now) => (before !== now && hasFocus(root.current)) || null}
        then={() => root.current?.querySelector('h3')?.focus()}
      />
    </>
  );
  return { count, watch };
};
