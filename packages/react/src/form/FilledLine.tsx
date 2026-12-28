'use client';

import { useCallback, useRef } from 'react';
import { filledLine } from '@odere-pro/ui-components-kit-core';
import { sparkle16 } from '@odere-pro/ui-components-kit-icons';
import Icon from '../Icon.tsx';
import { useShown } from '../use-root.ts';
import type { Filler } from './use-filled.ts';

type Props = { id: string; text: string; filler: Filler };

export default function FilledLine({ id, text, filler }: Props) {
  const line = useRef<HTMLParagraphElement>(null);
  const bind = useCallback(
    (shown: HTMLParagraphElement) => filledLine.followLine(shown, filler),
    [filler],
  );
  useShown(line, bind, text);
  return (
    <p ref={line} data-part="filled" id={id} hidden={text === ''}>
      <Icon svg={sparkle16} />
      <span>{text}</span>
    </p>
  );
}
