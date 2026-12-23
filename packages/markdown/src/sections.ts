import type { BlockNode, HeadingNode, MarkdownSection } from './types.ts';

export type MarkdownGroup = { heading?: HeadingNode; children: BlockNode[] };

const SECTION_LEVEL = 2;

const isHeading = (node: BlockNode): node is HeadingNode => node.type === 'heading';

export function groupSections(nodes: readonly BlockNode[]): MarkdownGroup[] {
  const groups: MarkdownGroup[] = [];
  for (const node of nodes) {
    const starts = isHeading(node) && node.level === SECTION_LEVEL;
    const ends = isHeading(node) && node.level < SECTION_LEVEL;
    if (starts) groups.push({ heading: node, children: [] });
    else if (ends || groups.length === 0) groups.push({ children: [node] });
    else groups.at(-1)?.children.push(node);
  }
  return groups;
}

export const sectionsOf = (nodes: readonly BlockNode[]): MarkdownSection[] =>
  nodes
    .filter((node) => isHeading(node))
    .filter((node) => node.level === SECTION_LEVEL)
    .map(({ id, label }) => ({ id, label }));
