import '@odere-pro/ui-components-kit-css/components/chat-bubble.css';
import type { ComponentProps, ReactNode } from 'react';
import {
  chatBubble,
  chatBubbleProblems,
  givenProps,
  rootAttributes,
  type ChatBubbleProps as ContractProps,
} from '@odere-pro/ui-components-kit-core';
import { checked } from '../../checked.ts';
import VisuallyHidden from '../VisuallyHidden/VisuallyHidden.tsx';

type Own = ContractProps & { children?: ReactNode };
export type ChatBubbleProps = Own & Omit<ComponentProps<'div'>, keyof Own>;

export default function ChatBubble({ children, ...props }: ChatBubbleProps) {
  const { author, isNew, ...attributes } = givenProps(
    chatBubble.props,
    checked('ChatBubble', props, chatBubbleProblems),
  );
  const root = rootAttributes(
    {
      className: 'ui-chat-bubble',
      'data-part': 'root',
      'data-new': isNew === true ? '' : undefined,
    },
    attributes,
  );
  return (
    <div {...root}>
      <div data-part="bubble">
        <VisuallyHidden text={author} data-part="author" /> {children}
      </div>
    </div>
  );
}
