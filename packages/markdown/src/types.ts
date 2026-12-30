export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

export type InlineNode =
  | { type: 'text'; text: string; unbroken?: true }
  | { type: 'break' }
  | { type: 'code'; text: string }
  | { type: 'anchor'; id: string }
  | { type: 'emphasis' | 'strong' | 'deleted'; children: InlineNode[] }
  | { type: 'link'; href: string; label: string; external: boolean; children: InlineNode[] }
  | { type: 'inlineFigure'; src: string; alt: string }
  | { type: 'noteRef'; id: string; target: string; number: number };

export type HeadingNode = {
  type: 'heading';
  level: HeadingLevel;
  id: string;
  label: string;
  children: InlineNode[];
};

export type TableCell = { text: string; children: InlineNode[] };

export type TableNode = {
  type: 'table';
  caption: string;
  number: number;
  numeric: number[];
  head: TableCell[];
  rows: TableCell[][];
};

export type ListItem = { checked?: boolean; children: BlockNode[] };

export type ListNode = {
  type: 'list';
  ordered: boolean;
  start: number;
  spread: boolean;
  items: ListItem[];
};

export type CalloutIcon = 'info' | 'check' | 'warning' | 'error' | 'help';

export type CalloutNode = {
  type: 'callout';
  icon: CalloutIcon;
  label: string;
  children: BlockNode[];
};

export type DiffLine = { change: 'same' | 'added' | 'removed'; text: string };

export type DataTableNode = {
  type: 'dataTable';
  csv: string;
  caption: string;
  number: number;
  place: string;
};

export type DiffNode = { type: 'diff'; text: string; lines: DiffLine[]; place: string };

export type BlockNode =
  | HeadingNode
  | { type: 'paragraph'; children: InlineNode[] }
  | { type: 'plain'; children: InlineNode[] }
  | ListNode
  | { type: 'quote'; children: BlockNode[] }
  | CalloutNode
  | TableNode
  | DataTableNode
  | DiffNode
  | { type: 'codeBlock'; text: string; language: string; place: string }
  | { type: 'figure'; src: string; alt: string; caption: string }
  | { type: 'anchor'; id: string }
  | { type: 'slot'; name: string }
  | { type: 'divider' };

export type MarkdownNode = BlockNode | InlineNode;

export type Note = { id: string; number: number; back: string[]; children: BlockNode[] };

export type MarkdownHeading = { id: string; label: string; level: HeadingLevel };

export type MarkdownSection = { id: string; label: string };

export type MarkdownTree = {
  title: string;
  frontMatter: string;
  headings: MarkdownHeading[];
  sections: MarkdownSection[];
  ids: string[];
  children: BlockNode[];
  notes: Note[];
};

export type AddressUse = 'link' | 'figure';

export type MarkdownOptions = {
  idPrefix?: string | undefined;
  figureHosts?: readonly string[] | undefined;
  resolve?: ((address: string, use: AddressUse) => string) | undefined;
};
