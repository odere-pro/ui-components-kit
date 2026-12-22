import type { MarkdownTexts } from '@odere-pro/core';
import type { InlineNode, MarkdownNode, MarkdownTree, TableNode } from '@odere-pro/markdown';
import type { AstroComponentFactory } from 'astro/runtime/server/index.js';

export type MarkdownComponents = Partial<Record<MarkdownNode['type'], AstroComponentFactory>>;

export type DrawContext = { texts: MarkdownTexts; components: MarkdownComponents };

export const tableName = (table: TableNode, texts: MarkdownTexts): string => {
  if (table.caption !== '') return table.caption;
  return table.number === 1 ? texts.table : `${texts.table} ${table.number}`;
};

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

export const sourceProblems = (props: {
  text?: string | undefined;
  tree?: MarkdownTree | undefined;
  idPrefix?: unknown;
  figureHosts?: unknown;
  resolve?: unknown;
}): string[] => {
  if (props.tree === undefined)
    return typeof props.text === 'string' ? [] : ['text: give the text or the tree'];
  return [
    ...(props.text === undefined ? [] : ['text: give the text or the tree, not the 2']),
    ...(['idPrefix', 'figureHosts', 'resolve'] as const)
      .filter((name) => props[name] !== undefined)
      .map((name) => `${name}: with a tree, give it to parseMarkdown`),
  ];
};
