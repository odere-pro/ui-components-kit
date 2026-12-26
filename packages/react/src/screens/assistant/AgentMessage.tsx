import { markdown } from '@odere-pro/ui-components-kit-core';
import type { ReactNode } from 'react';
import Markdown from '../../components/Markdown/Markdown.tsx';
import ProvenanceBadge from '../../components/ProvenanceBadge/ProvenanceBadge.tsx';
import { badge } from './data.ts';

type Props = { text: string; before?: ReactNode; children?: ReactNode };

const { texts } = markdown.fixtures.default;

export default function AgentMessage({ text, before, children }: Props) {
  return (
    <li className="assistant-answer">
      <ProvenanceBadge {...badge} />
      {before}
      <Markdown text={text} texts={texts} level={2} />
      {children}
    </li>
  );
}
