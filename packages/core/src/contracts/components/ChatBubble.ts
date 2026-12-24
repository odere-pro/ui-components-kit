import { boolean, defineContract, optional, string, type PropsOf } from '../schema.ts';
import { problemsOf } from '../given.ts';
import { emptyText } from '../problems.ts';

export const chatBubble = defineContract({
  name: 'ChatBubble',
  group: 'component',
  props: { author: string(), isNew: optional(boolean()) },
  fixtures: {
    default: { author: 'You' },
    isNew: { author: 'You', isNew: true },
    long: { author: 'You' },
  },
});

export type ChatBubbleProps = PropsOf<typeof chatBubble>;

export const chatBubbleProblems = problemsOf(chatBubble.props, (props) =>
  emptyText(props, ['author']),
);
