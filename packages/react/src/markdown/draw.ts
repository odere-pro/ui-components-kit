import { csvTable, type MarkdownTexts } from '@odere-pro/ui-components-kit-core';
import {
  parseMarkdown,
  type DataTableNode,
  type HeadingLevel,
  type HeadingNode,
  type InlineNode,
  type MarkdownNode,
  type MarkdownOptions,
  type MarkdownTree,
  type TableNode,
} from '@odere-pro/ui-components-kit-markdown';
import type { ComponentType, ReactNode } from 'react';

type NodeOf<Type, Node = MarkdownNode> = Node extends { type: infer Named }
  ? Type extends Named
    ? Node
    : never
  : never;

type OwnProps<Node> = { node: Node; texts: MarkdownTexts; children?: ReactNode };

export type MarkdownComponents = {
  [Type in MarkdownNode['type']]?: ComponentType<OwnProps<NodeOf<Type>>>;
};

export type DrawContext = {
  texts: MarkdownTexts;
  components: MarkdownComponents;
  slotContent?: ((name: string) => ReactNode) | undefined;
  level: number;
};

export const ownOf = (
  node: MarkdownNode,
  { components }: DrawContext,
): ComponentType<OwnProps<MarkdownNode>> | undefined =>
  components[node.type] as ComponentType<OwnProps<MarkdownNode>> | undefined;

const LAST_LEVEL = 6;

export const levelOf = (level: HeadingLevel, context: DrawContext): HeadingLevel =>
  Math.min(LAST_LEVEL, level + context.level - 1) as HeadingLevel;

export const headingLinkName = (
  { level, label }: HeadingNode,
  { texts }: DrawContext,
): string | undefined =>
  texts.headingLink && (level === 2 || level === 3)
    ? texts.headingLink.replace('{heading}', () => label)
    : undefined;

export const tableName = (table: TableNode | DataTableNode, texts: MarkdownTexts): string => {
  if (table.caption !== '') return table.caption;
  return table.number === 1 ? texts.table : `${texts.table} ${table.number}`;
};

export type DiffWords = { added: string; removed: string };

export const diffWordsOf = ({ added, removed }: MarkdownTexts): DiffWords | undefined =>
  added && removed ? { added, removed } : undefined;

const NUMBER = /^[-+]?\d+(?:[ ,.]\d{3})*(?:[.,]\d+)?\s?%?$/;

export const numberColumns = (csv: string): Record<string, 'number'> => {
  const [head = [], ...rows] = csvTable.parseCsv(csv);
  const isNumeric = (column: number): boolean => {
    const cells = rows.map((row) => (row[column] ?? '').trim()).filter((cell) => cell !== '');
    return cells.length > 0 && cells.every((cell) => NUMBER.test(cell));
  };
  return Object.fromEntries(
    head
      .filter((name, column) => column > 0 && name !== '' && isNumeric(column))
      .map((name) => [name, 'number' as const]),
  );
};

export const joinTexts = (nodes: readonly InlineNode[]): InlineNode[] =>
  nodes.reduce<InlineNode[]>((joined, node) => {
    const last = joined.at(-1);
    if (node.type !== 'text' || last?.type !== 'text' || node.unbroken || last.unbroken)
      return [...joined, node];
    return [...joined.slice(0, -1), { type: 'text', text: last.text + node.text }];
  }, []);

const targetsOf = (nodes: readonly InlineNode[]): string[] =>
  nodes.flatMap((node) => {
    if ('children' in node) return targetsOf(node.children);
    return node.type === 'noteRef' || node.type === 'anchor' ? [node.id] : [];
  });

export const withoutTitle = (tree: MarkdownTree): MarkdownTree['children'] => {
  const at = tree.children.findIndex((node) => node.type === 'heading' && node.level === 1);
  return tree.children.flatMap((node, index) => {
    if (index !== at || node.type !== 'heading') return [node];
    return [node.id, ...targetsOf(node.children)].map((id) => ({ type: 'anchor' as const, id }));
  });
};

export const freePrefix = (
  text: string,
  options: MarkdownOptions,
  ids: readonly string[],
  used: ReadonlySet<string>,
): string => {
  const given = options.idPrefix ?? '';
  if (given !== '') return given;
  let prefix = '';
  let own = ids;
  for (let count = 2; own.some((id) => used.has(id)); count += 1) {
    prefix = `text-${count}-`;
    own = parseMarkdown(text, { ...options, idPrefix: prefix }).ids;
  }
  return prefix;
};

export const sourceProblems = (props: {
  text?: string | undefined;
  tree?: MarkdownTree | undefined;
  idPrefix?: unknown;
  figureHosts?: unknown;
  resolve?: unknown;
}): string[] => {
  if (props.tree === undefined) return [];
  return [
    ...(props.text === undefined ? [] : ['text: give the text or the tree, not the 2']),
    ...(['idPrefix', 'figureHosts', 'resolve'] as const)
      .filter((name) => props[name] !== undefined)
      .map((name) => `${name}: with a tree, give it to parseMarkdown`),
  ];
};
