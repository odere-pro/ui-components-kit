import { nextFrame } from '../frame.ts';

const turns = new WeakMap<HTMLElement, symbol>();

export function say(status: HTMLElement | null | undefined, text: string, frame = nextFrame): void {
  if (!status) return;
  const turn = Symbol();
  turns.set(status, turn);
  status.textContent = '';
  frame(() => {
    if (turns.get(status) === turn) status.textContent = text;
  });
}

export function dropMessage(status: HTMLElement | null | undefined): void {
  if (status) turns.delete(status);
}
