import { Window } from 'happy-dom';

const IDS = [
  'id',
  'for',
  'list',
  'aria-controls',
  'aria-labelledby',
  'aria-describedby',
  'data-table',
  'popovertarget',
];
const BLOCKS =
  /^(?:address|article|aside|blockquote|dd|details|dialog|div|dl|dt|fieldset|figcaption|figure|footer|form|h[1-6]|header|hr|legend|li|main|nav|ol|p|pre|section|summary|table|tbody|td|tfoot|th|thead|tr|ul|template|datalist|option|select|optgroup)$/;

export const ROWS = ['.ui-button-group', ".ui-card > [data-part='actions']"];

const ON_OR_OFF = /^(?:multiple|required|disabled|checked|selected|hidden|open|readonly)$/;
const ONLY_IN_ASTRO = /^(?:data-astro-cid-.*|slot)$/;
const SVELTE_STYLE_SCOPE = /(?:^| )svelte-[a-z0-9]+(?= |$)/g;
const ONLY_SVELTE_SCOPE = /^svelte-[a-z0-9]+$/;
const COUNTER = /^(?:[a-z0-9]{1,2}|[0-9][a-z0-9]{2}|[sc][0-9]+|_[Rr]_[a-z0-9]*_(?:H[a-z0-9]+)?)$/;
const LINK_TO_ID = /url\(#([^)]+)\)/g;

type Names = Map<string, string>;

const nameOf = (id: string, names: Names): string => {
  if (!id.startsWith('ui-')) return id;
  const known = names.get(id);
  if (known !== undefined) return known;
  const stem = id
    .split('-')
    .filter((part) => !COUNTER.test(part))
    .join('-');
  const name = `${stem}#${names.size + 1}`;
  names.set(id, name);
  return name;
};

const attributeLine = (element: Element, names: Names): string =>
  element
    .getAttributeNames()
    .filter((name) => !ONLY_IN_ASTRO.test(name))
    .filter((name) => name !== 'class' || !ONLY_SVELTE_SCOPE.test(element.className))
    .sort()
    .map((name) => {
      const given = ON_OR_OFF.test(name) ? '' : (element.getAttribute(name) ?? '');
      const value = name === 'class' ? given.replace(SVELTE_STYLE_SCOPE, '').trim() : given;
      const shown = IDS.includes(name)
        ? value
            .split(/\s+/)
            .map((id) => nameOf(id, names))
            .join(' ')
        : name === 'style'
          ? value
              .replace(/\s*([:;])\s*/g, '$1')
              .replace(/;$/, '')
              .trim()
          : value.replace(LINK_TO_ID, (_, id: string) => `url(#${nameOf(id, names)})`);
      return ` ${name}="${shown}"`;
    })
    .join('');

const isBlock = (node: Node | null | undefined): boolean =>
  node === null || node === undefined || BLOCKS.test(node.nodeName.toLowerCase());

const linesOf = (
  parent: ParentNode & Node,
  names: Names,
  depth: number,
  keep: boolean,
): string[] => {
  const nodes = [...parent.childNodes].filter(
    (node) => node.nodeType === 1 || (node.nodeType === 3 && node.textContent !== ''),
  );
  const pad = '  '.repeat(depth);
  const isRow = parent.nodeType === 1 && (parent as Element).matches(ROWS.join());
  return nodes.flatMap((node, place) => {
    if (node.nodeType === 3) {
      const text = node.textContent ?? '';
      if (isRow && text.trim() === '') return [];
      if (keep) return [`${pad}${JSON.stringify(text)}`];
      let short = text.replace(/[ \t\r\n]+/g, ' ');
      if (place === 0 || isBlock(nodes[place - 1])) short = short.replace(/^ /, '');
      if (place === nodes.length - 1 || isBlock(nodes[place + 1])) short = short.replace(/ $/, '');
      return short === '' ? [] : [`${pad}${JSON.stringify(short)}`];
    }
    const element = node as Element;
    const tag = element.nodeName.toLowerCase();
    if (tag === 'script' || tag === 'style' || tag === 'link') return [];
    const inner = tag === 'template' ? (element as HTMLTemplateElement).content : element;
    return [
      `${pad}<${tag}${attributeLine(element, names)}>`,
      ...linesOf(inner, names, depth + 1, keep || tag === 'pre'),
    ];
  });
};

const withoutComments = (html: string): string => html.replace(/<!--[\s\S]*?-->/g, '');

const TAG_OR_END = /<\/?[a-z](?:"[^"]*"|[^">])*>|>/gi;
const LIBRARY_FOLDER = /\/packages\/(?:astro|svelte|react)\//g;

const joinText = (html: string): string =>
  html
    .replace(/\r\n?/g, '\n')
    .replace(TAG_OR_END, (found) => (found === '>' ? '&gt;' : found))
    .replace(LIBRARY_FOLDER, '/packages/');

export const outline = (html: string): string => {
  const page = new Window({ settings: { disableJavaScriptEvaluation: true } }).document;
  page.body.innerHTML = joinText(withoutComments(html));
  return linesOf(page.body as unknown as ParentNode & Node, new Map(), 0, false).join('\n');
};
