'use client';

import './rules.css';
import type { ReactNode } from 'react';
import KitInspect from '../../kit/KitInspect.tsx';
import { useRoot, useShown } from '../../../use-root.ts';

type Props = {
  title: string;
  text: string;
  layout?: 'row' | 'stack';
  children: ReactNode;
};

const keepOpen = (root: HTMLElement): (() => void) => {
  const stopStill = (event: Event): void => {
    const { target } = event;
    if (target instanceof Element && target.closest('[data-rules-still]') !== null)
      event.stopPropagation();
  };
  root.addEventListener('click', stopStill, { capture: true });
  return () => root.removeEventListener('click', stopStill, { capture: true });
};

export default function PartNumbers({ title, text, layout, children }: Props) {
  const { root, ref } = useRoot<HTMLDivElement>();
  useShown(root, keepOpen);
  return (
    <div className="rules-part" data-layout={layout} ref={ref}>
      <h3>{title}</h3>
      <p>{text}</p>
      <KitInspect label={title}>{children}</KitInspect>
    </div>
  );
}
