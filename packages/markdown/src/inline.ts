import type { Definition, Link as LinkNode, PhrasingContent } from 'mdast';
import { readAddress } from './address.ts';
import { anchorsOf, isBreak, textOfHtml } from './html.ts';
import { splitShortIds } from './short-id.ts';
import type { InlineNode, MarkdownOptions } from './types.ts';

export type AnchorNode = Extract<InlineNode, { type: 'anchor' }>;

export type InlineContext = {
  options: MarkdownOptions;
  definitions: ReadonlyMap<string, Definition>;
  noteRef: (identifier: string) => InlineNode[];
  anchor: (name: string) => AnchorNode[];
};

type FigureNode = Extract<PhrasingContent, { type: 'image' | 'imageReference' }>;

type FigureSource = { address: string; alt: string; caption: string };

export const collapse = (text: string): string => text.replace(/\s+/g, ' ').trim();

const text = (value: string): InlineNode[] => (value === '' ? [] : [{ type: 'text', text: value }]);

const textOfNode = (node: InlineNode): string => {
  if ('children' in node) return node.children.map(textOfNode).join('');
  if (node.type === 'text' || node.type === 'code') return node.text;
  if (node.type === 'inlineFigure') return node.alt;
  return node.type === 'break' ? ' ' : '';
};

export const textOf = (nodes: readonly InlineNode[]): string =>
  collapse(nodes.map(textOfNode).join(''));

export function figureSource(node: FigureNode, context: InlineContext): FigureSource | undefined {
  const alt = node.alt ?? '';
  if (node.type === 'image') return { address: node.url, alt, caption: collapse(node.title ?? '') };
  const found = context.definitions.get(node.identifier);
  return found && { address: found.url, alt, caption: collapse(found.title ?? '') };
}

export const holds = (
  nodes: readonly InlineNode[],
  types: readonly InlineNode['type'][],
): boolean =>
  nodes.some(
    (node) => types.includes(node.type) || ('children' in node && holds(node.children, types)),
  );

const nameFigure = (nodes: readonly InlineNode[], alt: string): InlineNode[] =>
  nodes.map((node) => {
    if (node.type === 'inlineFigure') return { ...node, alt };
    return 'children' in node ? { ...node, children: nameFigure(node.children, alt) } : node;
  });

const withName = (nodes: readonly InlineNode[], label: string): InlineNode[] =>
  holds(nodes, ['inlineFigure'])
    ? nameFigure(nodes, label)
    : [...nodes.filter((node) => node.type === 'anchor'), ...text(label)];

const textOfLink = ({ children: [only, ...rest] }: LinkNode): string =>
  only?.type === 'text' && rest.length === 0 ? only.value : '';

const isBareAddress = (node: LinkNode): boolean =>
  node.url.split('://').at(-1) === textOfLink(node) && node.url.includes('://');

const linkTo = (address: string, children: InlineNode[], context: InlineContext): InlineNode[] => {
  const found = readAddress(address, 'link', context.options);
  if (found === undefined) return children;
  const label = textOf(children);
  if (label !== '') return [{ type: 'link', ...found, label, children }];
  const name = collapse(address) || found.href;
  return [{ type: 'link', ...found, label: name, children: withName(children, name) }];
};

function readFigure(source: FigureSource, context: InlineContext, inLink: boolean): InlineNode[] {
  const found = readAddress(source.address, 'figure', context.options);
  if (found !== undefined) return [{ type: 'inlineFigure', src: found.href, alt: source.alt }];
  return inLink ? text(source.alt) : linkTo(source.address, text(source.alt), context);
}

export function readInline(
  nodes: readonly PhrasingContent[],
  context: InlineContext,
  inLink = false,
): InlineNode[] {
  return nodes.flatMap((node): InlineNode[] => {
    switch (node.type) {
      case 'text':
        return splitShortIds(node.value);
      case 'inlineCode':
        return [{ type: 'code', text: node.value }];
      case 'break':
        return [{ type: 'break' }];
      case 'emphasis':
        return [{ type: 'emphasis', children: readInline(node.children, context, inLink) }];
      case 'strong':
        return [{ type: 'strong', children: readInline(node.children, context, inLink) }];
      case 'delete':
        return [{ type: 'deleted', children: readInline(node.children, context, inLink) }];
      case 'html':
        if (isBreak(node.value)) return [{ type: 'break' }];
        return [...anchorsOf(node.value).flatMap(context.anchor), ...text(textOfHtml(node.value))];
      case 'link':
        if (isBareAddress(node)) return linkTo(node.url, text(textOfLink(node)), context);
        return linkTo(node.url, readInline(node.children, context, true), context);
      case 'linkReference': {
        const children = readInline(node.children, context, true);
        const found = context.definitions.get(node.identifier);
        return found ? linkTo(found.url, children, context) : children;
      }
      case 'image':
      case 'imageReference': {
        const source = figureSource(node, context);
        return source ? readFigure(source, context, inLink) : text(node.alt ?? '');
      }
      case 'footnoteReference':
        return inLink ? [] : context.noteRef(node.identifier);
      default:
        return [];
    }
  });
}
