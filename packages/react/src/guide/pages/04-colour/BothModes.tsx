'use client';

import './colour.css';
import { looks } from '../../kit/tokens.ts';
import { bindLine, bothModes } from './both-modes.ts';
import { useRoot, useShown } from '../../../use-root.ts';

type Props = {
  colour: string;
};

export default function BothModes({ colour }: Props) {
  const { root, ref } = useRoot<HTMLParagraphElement>();
  useShown(root, bindLine, colour);
  const [first] = looks;
  if (first === undefined) throw new Error('The tokens have no look');
  return (
    <p className="colour-modes" data-both-modes={colour} ref={ref}>
      {bothModes(colour, first)}
    </p>
  );
}
