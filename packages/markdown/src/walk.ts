import type { Definition, FootnoteDefinition, Nodes, Root, RootContent } from 'mdast';

export const MAX_DEPTH = 60;

const childrenOf = (node: Nodes): RootContent[] =>
  'children' in node ? (node.children as RootContent[]) : [];

const plainText = (node: Nodes): string => {
  const parts: string[] = [];
  const stack: Nodes[] = [node];
  for (let next = stack.pop(); next !== undefined; next = stack.pop()) {
    if ('value' in next && next.type !== 'html') parts.push(next.value);
    stack.push(...[...childrenOf(next)].reverse());
  }
  return parts.join(' ');
};

const plainNode = (node: RootContent): RootContent => {
  const text = { type: 'text', value: plainText(node) } as const;
  if (['emphasis', 'strong', 'delete', 'link', 'linkReference'].includes(node.type)) return text;
  const paragraph = { type: 'paragraph', children: [text] } as const;
  return node.type === 'listItem'
    ? { type: 'listItem', children: [{ ...paragraph, children: [text] }] }
    : { ...paragraph, children: [text] };
};

export type Sources = {
  definitions: Map<string, Definition>;
  notes: Map<string, FootnoteDefinition>;
};

export function collectSources(root: Root): Sources {
  const definitions = new Map<string, Definition>();
  const notes = new Map<string, FootnoteDefinition>();
  const stack: Nodes[] = [root];
  for (let node = stack.pop(); node !== undefined; node = stack.pop()) {
    if (node.type === 'definition' && !definitions.has(node.identifier))
      definitions.set(node.identifier, node);
    if (node.type === 'footnoteDefinition' && !notes.has(node.identifier))
      notes.set(node.identifier, node);
    stack.push(...[...childrenOf(node)].reverse());
  }
  return { definitions, notes };
}

export function limitDepth(root: Root): Root {
  const stack: { node: Nodes; depth: number }[] = [{ node: root, depth: 0 }];
  for (let next = stack.pop(); next !== undefined; next = stack.pop()) {
    const children = childrenOf(next.node);
    const { depth } = next;
    children.forEach((child, at) => {
      if (childrenOf(child).length === 0) return;
      if (depth >= MAX_DEPTH) children[at] = plainNode(child);
      else stack.push({ node: child, depth: depth + 1 });
    });
  }
  return root;
}
