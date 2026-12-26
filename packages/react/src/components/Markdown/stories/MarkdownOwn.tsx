import type { MarkdownNode } from '@odere-pro/ui-components-kit-markdown';
import type { ReactNode } from 'react';

type Props = { node: MarkdownNode; children?: ReactNode };

export default function MarkdownOwn({ node, children }: Props) {
  return <div data-own={node.type}>{children}</div>;
}
