import { csvTable, headingLink } from '@odere-pro/ui-components-kit-core';
import { languageClass, type BlockNode } from '@odere-pro/ui-components-kit-markdown';
import { createElement } from 'react';
import Callout from '../components/Callout/Callout.tsx';
import CopyButton from '../components/CopyButton/CopyButton.tsx';
import DataTable from '../components/DataTable/DataTable.tsx';
import Divider from '../components/Divider/Divider.tsx';
import Figure from '../components/Figure/Figure.tsx';
import Link from '../components/Link/Link.tsx';
import List from '../components/List/List.tsx';
import Quote from '../components/Quote/Quote.tsx';
import TaskMark from '../list/TaskMark.tsx';
import Diff from './Diff.tsx';
import {
  diffWordsOf,
  headingLinkName,
  levelOf,
  numberColumns,
  ownOf,
  tableName,
  type DrawContext,
} from './draw.ts';
import Inlines from './Inlines.tsx';
import RichTable from './RichTable.tsx';

type Props = { nodes: readonly BlockNode[]; context: DrawContext };
type One = { node: BlockNode; context: DrawContext };

export default function Blocks({ nodes, context }: Props) {
  return nodes.map((node, i) => <DrawnNode key={i} node={node} context={context} />);
}

const childrenOf = (node: BlockNode, context: DrawContext) => {
  if (node.type === 'quote' || node.type === 'callout')
    return <Blocks nodes={node.children} context={context} />;
  return 'children' in node ? <Inlines nodes={node.children} context={context} /> : undefined;
};

function DrawnNode({ node, context }: One) {
  const { texts } = context;
  const Own = ownOf(node, context);
  const inner = childrenOf(node, context);
  const code = (text: string, language: string, place: string) => (
    <CopyButton {...texts.copy} description={place}>
      <pre>
        <code className={languageClass(language)}>{text}</code>
      </pre>
    </CopyButton>
  );
  if (Own) return createElement(Own, { node, texts }, inner);
  switch (node.type) {
    case 'heading': {
      const Heading = `h${levelOf(node.level, context)}` as const;
      const name = headingLinkName(node, context);
      return (
        <Heading id={node.id} tabIndex={-1}>
          {inner}
          {name !== undefined && <Link {...headingLink(node.id, name)} />}
        </Heading>
      );
    }
    case 'paragraph':
      return <p>{inner}</p>;
    case 'plain':
      return inner;
    case 'quote':
      return <Quote>{inner}</Quote>;
    case 'callout':
      return (
        <Callout label={node.label} icon={node.icon}>
          {inner}
        </Callout>
      );
    case 'anchor':
      return <span id={node.id} tabIndex={-1} />;
    case 'divider':
      return <Divider />;
    case 'slot': {
      const content = context.slotContent?.(node.name) ?? false;
      return typeof content !== 'boolean' && <div data-part="slot">{content}</div>;
    }
    case 'figure':
      return (
        <Figure
          src={node.src}
          alt={node.alt}
          {...(node.caption === '' ? {} : { caption: node.caption })}
        />
      );
    case 'codeBlock':
      return code(node.text, node.language, node.place);
    case 'diff': {
      const words = diffWordsOf(texts);
      if (words === undefined) return code(node.text, 'diff', node.place);
      return <Diff node={node} copy={texts.copy} words={words} />;
    }
    case 'dataTable':
      if (csvTable.csvProblems(node.csv).length > 0) return code(node.csv, 'csv', node.place);
      return (
        <DataTable
          csv={node.csv}
          caption={tableName(node, texts)}
          columns={numberColumns(node.csv)}
          captionHidden
        />
      );
    case 'list':
      return (
        <List
          numbered={node.ordered}
          start={node.start}
          spread={node.spread}
          itemsContent={node.items.map(({ checked, children }, item) => (
            <li
              key={item}
              data-task={checked === undefined ? undefined : checked ? 'done' : 'open'}
            >
              {checked !== undefined && (
                <TaskMark done={checked} label={checked ? texts.done : texts.open} />
              )}
              <Blocks nodes={children} context={context} />
            </li>
          ))}
        />
      );
    case 'table':
      return <RichTable node={node} context={context} />;
  }
}
