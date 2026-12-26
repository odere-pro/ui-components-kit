import Button from '@odere-pro/ui-components-kit-react/Button';
import type { ReactNode } from 'react';
import type { Values } from './samples.ts';
import { anyPart } from './types.ts';

const text = <p>Text.</p>;
const button = <Button label="Copy" />;

const slots: Record<string, Record<string, ReactNode>> = {
  AgentAura: { children: text },
  Button: { children: <svg width="16" height="16" aria-hidden="true" /> },
  ButtonGroup: { children: button },
  Callout: { children: text },
  Card: { children: text, actions: button },
  ChatBubble: { children: text },
  CopyButton: { children: <pre>make check</pre> },
  Dialog: { children: text },
  DocLayout: { children: text },
  Figure: { children: text },
  Frame: { children: text, right: text },
  Part: { children: text },
  Popover: { children: text },
  Quote: { children: text },
  Section: { children: text },
  Tooltip: { children: button },
};

export default function Sample({ name, values }: { name: string; values: Values }) {
  const Part = anyPart(name);
  return <Part {...values} {...slots[name]} data-sample={name} />;
}
