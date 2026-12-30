import type { MarkdownNode, MarkdownTree, TableNode } from '@odere-pro/ui-components-kit-markdown';

type NodeType = MarkdownNode['type'];

export const drawnBy: Readonly<Record<NodeType, string>> = {
  heading: 'Section, or h1 to h6',
  paragraph: 'p',
  plain: 'The text of a list item',
  list: 'List',
  table: 'Table',
  dataTable: 'DataTable',
  diff: 'The lines of the InlineDiff',
  codeBlock: 'CopyButton',
  figure: 'Figure',
  callout: 'Callout',
  quote: 'Quote',
  divider: 'Divider',
  slot: 'The part that the page gives',
  link: 'Link',
  code: 'code',
  strong: 'strong',
  emphasis: 'em',
  deleted: 'del',
  noteRef: 'A Link to the footnote',
  inlineFigure: 'img',
  anchor: 'An id for a link',
  break: 'br',
  text: 'The text',
};

const cellsOf = (table: TableNode): MarkdownNode[] =>
  [table.head, ...table.rows].flatMap((row) => row.flatMap((cell) => cell.children));

const insideOf = (node: MarkdownNode): MarkdownNode[] => {
  if (node.type === 'table') return cellsOf(node);
  if (node.type === 'list') return node.items.flatMap((item) => item.children);
  return 'children' in node ? node.children : [];
};

export const foundIn = (tree: MarkdownTree): string[][] => {
  const counts = new Map<NodeType, number>();
  const count = (node: MarkdownNode): void => {
    counts.set(node.type, (counts.get(node.type) ?? 0) + 1);
    insideOf(node).forEach(count);
  };
  tree.children.forEach(count);
  tree.notes.flatMap((note) => note.children).forEach(count);
  return (Object.keys(drawnBy) as NodeType[])
    .filter((type) => type !== 'text' && type !== 'plain' && counts.has(type))
    .map((type) => [type, drawnBy[type], String(counts.get(type))]);
};
