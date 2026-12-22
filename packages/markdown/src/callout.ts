import type { Blockquote, Paragraph } from 'mdast';
import type { CalloutIcon } from './types.ts';

const HEAD = /^\[!([a-z][\w -]*)\][+-]?[ \t]*/i;

const WORDS: Readonly<Record<Exclude<CalloutIcon, 'info'>, string>> = {
  check: 'tip hint success check done',
  warning: 'warning caution attention',
  error: 'danger error bug failure fail',
  help: 'question help faq',
};

const iconOf = (name: string): CalloutIcon => {
  for (const icon of ['check', 'warning', 'error', 'help'] as const)
    if (WORDS[icon].split(' ').includes(name)) return icon;
  return 'info';
};

export type CalloutHead = {
  icon: CalloutIcon;
  word: string;
  title: Paragraph['children'];
  rest: Blockquote['children'];
};

const wordOf = (name: string): string => {
  const words = name.replace(/[-_]+/g, ' ').trim().toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
};

const splitLine = (
  children: Paragraph['children'],
): { title: Paragraph['children']; body: Paragraph['children'] } => {
  const at = children.findIndex(
    (child) => child.type === 'break' || (child.type === 'text' && child.value.includes('\n')),
  );
  const child = children[at];
  if (child === undefined) return { title: children, body: [] };
  if (child.type !== 'text') return { title: children.slice(0, at), body: children.slice(at + 1) };
  const line = child.value.indexOf('\n');
  return {
    title: [...children.slice(0, at), { ...child, value: child.value.slice(0, line) }],
    body: [{ ...child, value: child.value.slice(line + 1) }, ...children.slice(at + 1)],
  };
};

export function readCallout(quote: Blockquote): CalloutHead | undefined {
  const [first, ...others] = quote.children;
  if (first?.type !== 'paragraph') return undefined;
  const [lead, ...inline] = first.children;
  if (lead?.type !== 'text') return undefined;
  const match = HEAD.exec(lead.value);
  if (match === null) return undefined;
  const name = match[1] ?? '';
  const { title, body } = splitLine([
    { ...lead, value: lead.value.slice(match[0].length) },
    ...inline,
  ]);
  return {
    icon: iconOf(name.trim().toLowerCase()),
    word: wordOf(name),
    title,
    rest: [...(body.length === 0 ? [] : [{ ...first, children: body }]), ...others],
  };
}
