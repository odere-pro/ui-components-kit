import type { ComponentType } from 'react';
import { withSlots } from './slots.tsx';

type Props = { component: ComponentType<never>; args?: Record<string, unknown> };

export default function StoryHost({ component, args = {} }: Props) {
  const Part = component as ComponentType<Record<string, unknown>>;
  return <Part {...withSlots(args)} />;
}
