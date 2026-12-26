'use client';

import { useLayoutEffect, useRef } from 'react';
import { formMessages } from '@odere-pro/ui-components-kit-core';
import { errorCircle16 } from '@odere-pro/ui-components-kit-icons';
import Icon from '../Icon.tsx';

type Props = {
  id: string;
  word?: string | undefined;
  text?: string | undefined;
  unknown?: boolean;
};

export default function FormMessage({ id, word, text, unknown = false }: Props) {
  const message = useRef<HTMLParagraphElement>(null);
  const shown = useRef(text);
  const isHidden = unknown || text === undefined;
  useLayoutEffect(() => {
    const drawn = message.current;
    if (drawn === null || text === shown.current) return;
    shown.current = text;
    const isDrawn =
      drawn.hidden === isHidden && (drawn.textContent ?? '').trimEnd().endsWith(text ?? '');
    if (!unknown && !isDrawn) formMessages.setMessage(drawn, text);
  }, [text, unknown, isHidden]);
  return (
    <p
      ref={message}
      data-part="message"
      id={id}
      data-ui-unknown={unknown ? '' : undefined}
      hidden={isHidden}
    >
      <Icon svg={errorCircle16} />
      {word === undefined ? (
        <span key="text">{text}</span>
      ) : (
        <span key="word">
          <span data-part="word">{word}</span>
          {` ${text ?? ''}`}
        </span>
      )}
    </p>
  );
}
