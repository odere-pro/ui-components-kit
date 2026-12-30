import GithubSlugger from 'github-slugger';
import type {
  Blockquote,
  Code,
  FootnoteDefinition,
  Heading,
  List,
  Paragraph,
  Root,
  RootContent,
  Table,
} from 'mdast';
import { fromMarkdown } from 'mdast-util-from-markdown';
import { gfmFromMarkdown } from 'mdast-util-gfm';
import { gfm } from 'micromark-extension-gfm';
import { readAddress } from './address.ts';
import { readCallout } from './callout.ts';
import { readDiff } from './diff.ts';
import { splitFrontMatter } from './front-matter.ts';
import { anchorsOf, slotOf, textOfHtml } from './html.ts';
import {
  collapse,
  figureSource,
  holds,
  readInline,
  textOf,
  type AnchorNode,
  type InlineContext,
} from './inline.ts';
import { sectionsOf } from './sections.ts';
import { collectSources, limitDepth } from './walk.ts';
import type {
  BlockNode,
  InlineNode,
  MarkdownHeading,
  MarkdownOptions,
  MarkdownTree,
  Note,
  TableCell,
} from './types.ts';

const EXTENSIONS = { extensions: [gfm()], mdastExtensions: [gfmFromMarkdown()] };

const NAME = /\s*\{#([\w.:-]+)\}\s*$/;

const splitName = (nodes: InlineNode[]): { name: string; children: InlineNode[] } => {
  const last = nodes.at(-1);
  const match = last?.type === 'text' ? NAME.exec(last.text) : null;
  if (last?.type !== 'text' || match === null) return { name: '', children: nodes };
  const text = last.text.slice(0, match.index);
  return {
    name: match[1] ?? '',
    children: [...nodes.slice(0, -1), ...(text === '' ? [] : [{ ...last, text }])],
  };
};

class Reader {
  readonly headings: MarkdownHeading[] = [];
  readonly notes: Note[] = [];
  private readonly noteOf = new Map<string, Note>();
  private readonly slugger = new GithubSlugger();
  private readonly captions = new Map<string, number>();
  private readonly codes = new Map<string, number>();
  private readonly prefix: string;
  private readonly sources: Map<string, FootnoteDefinition>;
  private readonly context: InlineContext;
  private readonly anchors = new Set<string>();
  private place = '';
  private tables = 0;

  constructor(root: Root, options: MarkdownOptions) {
    const { definitions, notes } = collectSources(root);
    this.prefix = options.idPrefix ?? '';
    this.sources = notes;
    this.context = {
      options,
      definitions,
      noteRef: (id) => this.noteRef(id),
      anchor: (name) => this.anchor(name),
    };
  }

  blocks(nodes: readonly RootContent[], tight = false): BlockNode[] {
    return nodes.flatMap((node) => this.block(node, tight));
  }

  ids(): string[] {
    return [...this.anchors].map((name) => `${this.prefix}${name}`);
  }

  readNotes(): Note[] {
    for (const [identifier, note] of this.noteOf)
      note.children = this.blocks(this.sources.get(identifier)?.children ?? []);
    return this.notes;
  }

  private id(label: string): string {
    const next = () => this.slugger.slug(label) || this.slugger.slug('section');
    let name = next();
    while (this.anchors.has(name)) name = next();
    this.anchors.add(name);
    return `${this.prefix}${name}`;
  }

  private anchor(name: string): AnchorNode[] {
    if (name === '' || this.anchors.has(name)) return [];
    this.anchors.add(name);
    return [{ type: 'anchor', id: `${this.prefix}${name}` }];
  }

  private noteRef(identifier: string): InlineNode[] {
    if (!this.sources.has(identifier)) return [];
    let note = this.noteOf.get(identifier);
    if (note === undefined) {
      const number = this.notes.length + 1;
      note = { id: this.id(`footnote-${number}`), number, back: [], children: [] };
      this.noteOf.set(identifier, note);
      this.notes.push(note);
    }
    const id = this.id(`footnote-${note.number}-ref`);
    note.back.push(id);
    return [{ type: 'noteRef', id, target: note.id, number: note.number }];
  }

  private block(node: RootContent, tight: boolean): BlockNode[] {
    switch (node.type) {
      case 'heading':
        return this.heading(node);
      case 'paragraph':
        return this.paragraph(node, tight);
      case 'list':
        return this.list(node);
      case 'table':
        return this.table(node);
      case 'code':
        return [this.code(node)];
      case 'thematicBreak':
        return [{ type: 'divider' }];
      case 'html':
        return this.html(node.value);
      case 'blockquote':
        return this.quote(node);
      default:
        return [];
    }
  }

  private code(node: Code): BlockNode {
    const place = this.numbered(this.codes);
    const language = node.lang ?? '';
    const text = node.value;
    if (text.trim() !== '' && language.toLowerCase() === 'diff')
      return { type: 'diff', text, lines: readDiff(text), place };
    if (text.trim() !== '' && language.toLowerCase() === 'csv')
      return { type: 'dataTable', csv: text, ...this.tableName(), place };
    return { type: 'codeBlock', text, language, place };
  }

  private tableName(): { caption: string; number: number } {
    this.tables += 1;
    return {
      caption: this.place === '' ? '' : this.numbered(this.captions),
      number: this.tables,
    };
  }

  private numbered(counts: Map<string, number>): string {
    const count = (counts.get(this.place) ?? 0) + 1;
    counts.set(this.place, count);
    return count === 1 ? this.place : `${this.place} ${count}`.trim();
  }

  private quote(node: Blockquote): BlockNode[] {
    const callout = readCallout(node);
    if (callout === undefined) return [{ type: 'quote', children: this.blocks(node.children) }];
    const title = readInline(callout.title, this.context);
    const rich = holds(title, ['link', 'noteRef', 'anchor']);
    const label = rich ? '' : textOf(title);
    return [
      {
        type: 'callout',
        icon: callout.icon,
        label: label === '' ? callout.word : `${callout.word}: ${label}`,
        children: [...(rich ? this.line(title, false) : []), ...this.blocks(callout.rest)],
      },
    ];
  }

  private heading(node: Heading): BlockNode[] {
    const { name, children } = splitName(readInline(node.children, this.context));
    const label = textOf(children);
    if (label === '') return this.line(children, false);
    const id = this.anchor(name)[0]?.id ?? this.id(label);
    this.headings.push({ id, label, level: node.depth });
    this.place = label;
    return [{ type: 'heading', level: node.depth, id, label, children }];
  }

  private paragraph(node: Paragraph, tight: boolean): BlockNode[] {
    const parts = node.children.filter(
      (child) => child.type !== 'break' && !(child.type === 'text' && child.value.trim() === ''),
    );
    const [only] = parts;
    if (parts.length === 1 && (only?.type === 'image' || only?.type === 'imageReference')) {
      const source = figureSource(only, this.context);
      const found = source && readAddress(source.address, 'figure', this.context.options);
      if (source && found)
        return [{ type: 'figure', src: found.href, alt: source.alt, caption: source.caption }];
    }
    return this.line(readInline(node.children, this.context), tight);
  }

  private line(nodes: InlineNode[], tight: boolean): BlockNode[] {
    const { name, children: rest } = splitName(nodes);
    const children = [...this.anchor(name), ...rest];
    const anchors = children.filter((child) => child.type === 'anchor');
    if (anchors.length === children.length) return anchors;
    return [{ type: tight ? 'plain' : 'paragraph', children }];
  }

  private html(value: string): BlockNode[] {
    const name = slotOf(value);
    if (name !== undefined) return [{ type: 'slot', name }];
    const texts = textOfHtml(value)
      .split(/\n\s*\n/)
      .map(collapse)
      .filter((text) => text !== '');
    return [
      ...anchorsOf(value).flatMap((name) => this.anchor(name)),
      ...texts.map((text): BlockNode => ({
        type: 'paragraph',
        children: [{ type: 'text', text }],
      })),
    ];
  }

  private list(node: List): BlockNode[] {
    const spread = node.spread === true || node.children.some((item) => item.spread === true);
    return [
      {
        type: 'list',
        ordered: node.ordered === true,
        start: node.start ?? 1,
        spread,
        items: node.children.map((item) => ({
          ...(typeof item.checked === 'boolean' ? { checked: item.checked } : {}),
          children: this.blocks(item.children, !spread),
        })),
      },
    ];
  }

  private table(node: Table): BlockNode[] {
    const width = node.children[0]?.children.length ?? 0;
    const cells: TableCell[][] = node.children.map((row) =>
      row.children.slice(0, width).map((cell) => {
        const children = readInline(cell.children, this.context);
        return { text: textOf(children), children };
      }),
    );
    const [head = [], ...rows] = cells;
    const numeric = head.flatMap((_, column) => (node.align?.[column] === 'right' ? [column] : []));
    return [{ type: 'table', ...this.tableName(), numeric, head, rows }];
  }
}

export function parseMarkdown(text: string, options: MarkdownOptions = {}): MarkdownTree {
  const { frontMatter, body } = splitFrontMatter(text);
  const root = fromMarkdown(body, EXTENSIONS);
  const reader = new Reader(root, options);
  const children = reader.blocks(limitDepth(root).children);
  const notes = reader.readNotes();
  const title = children.find((node) => node.type === 'heading' && node.level === 1);
  return {
    title: title?.type === 'heading' ? title.label : '',
    frontMatter,
    headings: reader.headings,
    sections: sectionsOf(children),
    ids: reader.ids(),
    children,
    notes,
  };
}
