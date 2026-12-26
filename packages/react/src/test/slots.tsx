import type { ComponentType, ReactNode } from 'react';
import parse from 'html-react-parser';
import StoryHost from './StoryHost.tsx';

type Part = ComponentType<never>;

export type SlotValue =
  | string
  | Part
  | { component: Part; props?: Record<string, unknown>; slots?: Record<string, SlotValue> };

const nodeOf = (value: SlotValue): ReactNode => {
  if (typeof value === 'string') return parse(value);
  if (typeof value === 'function') return <StoryHost component={value} />;
  const { component, props, slots } = value;
  return <StoryHost component={component} args={{ ...props, slots }} />;
};

export const withSlots = ({
  slots = {},
  ...props
}: Record<string, unknown>): Record<string, unknown> => ({
  ...props,
  ...Object.fromEntries(
    Object.entries(slots as Record<string, SlotValue | undefined>).flatMap(([name, value]) =>
      value === undefined ? [] : [[name === 'default' ? 'children' : name, nodeOf(value)]],
    ),
  ),
});
