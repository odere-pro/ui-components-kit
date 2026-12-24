import type { Component, Snippet } from 'svelte';

type Part = Component<Record<string, unknown>>;

export type SlotValue =
  | string
  | Part
  | { component: Part; props?: Record<string, unknown>; slots?: Record<string, SlotValue> };

type Slot = { name: string; value: SlotValue };
type Draw = (target: unknown, value: unknown) => void;

const snippetName = (slot: string): string => (slot === 'default' ? 'children' : slot);

export const splitArgs = ({ slots = {}, ...props }: Record<string, unknown>) => ({
  props,
  slots: Object.entries(slots as Record<string, SlotValue | undefined>).flatMap(
    ([name, value]): Slot[] => (value === undefined ? [] : [{ name: snippetName(name), value }]),
  ),
});

export const snippetWith = (piece: Snippet<[SlotValue]>, value: SlotValue): Snippet => {
  const draw = piece as unknown as Draw;
  const given = typeof document === 'undefined' ? value : () => value;
  return ((target: unknown) => draw(target, given)) as unknown as Snippet;
};
