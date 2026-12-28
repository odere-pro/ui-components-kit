import type { InlineNode } from '@odere-pro/ui-components-kit-markdown';
import { createElement } from 'react';
import Link from '../components/Link/Link.tsx';
import VisuallyHidden from '../components/VisuallyHidden/VisuallyHidden.tsx';
import { joinTexts, ownOf, type DrawContext } from './draw.ts';

type Props = { nodes: readonly InlineNode[]; context: DrawContext };

const elements = { emphasis: 'em', strong: 'strong', deleted: 'del' } as const;

export default function Inlines({ nodes, context }: Props) {
  const drawn = context.components.text === undefined ? joinTexts(nodes) : nodes;
  return drawn.map((node, i) => <Inline key={i} node={node} context={context} />);
}

function Inline({ node, context }: { node: InlineNode; context: DrawContext }) {
  const { texts } = context;
  const Own = ownOf(node, context);
  const inner = 'children' in node && <Inlines nodes={node.children} context={context} />;
  if (Own) return createElement(Own, { node, texts }, inner || undefined);
  switch (node.type) {
    case 'text':
      return node.unbroken ? <span data-unbroken="">{node.text}</span> : node.text;
    case 'code':
      return <code>{node.text}</code>;
    case 'anchor':
      return <span id={node.id} tabIndex={-1} />;
    case 'break':
      return <br />;
    case 'inlineFigure':
      return <img src={node.src} alt={node.alt} />;
    case 'noteRef':
      return (
        <sup>
          <Link
            id={node.id}
            href={`#${node.target}`}
            label={`${texts.footnote} ${node.number}`}
            labelContent={
              <>
                <VisuallyHidden text={`${texts.footnote} `} />
                {node.number}
              </>
            }
          />
        </sup>
      );
    case 'link':
      return (
        <Link
          href={node.href}
          label={node.label}
          external={node.external}
          externalHint={texts.externalHint}
          labelContent={inner}
        />
      );
    default: {
      const Element = elements[node.type];
      return <Element>{inner}</Element>;
    }
  }
}
