export type DrawingNode = string | DrawingElement;
export type DrawingElement = {
  readonly tag: string;
  readonly attributes: Readonly<Record<string, string>>;
  readonly children: readonly DrawingNode[];
};
export type Colours = Readonly<Record<string, string>>;

type Open = { tag: string; attributes: Record<string, string>; children: (string | Open)[] };

export const MAX_LEVELS = 60;

const words = (text: string): ReadonlySet<string> => new Set(text.split(' '));

const TAGS = words(
  'svg g defs marker title desc rect path line polyline polygon circle ellipse text tspan',
);
const REFERENCES = words('marker-start marker-mid marker-end');
const COLOURS = words('fill stroke');
const WORDS = words('text tspan');
const ATTRIBUTES = words(
  [
    'xmlns viewBox preserveAspectRatio role aria-label id transform opacity',
    'x y dx dy x1 y1 x2 y2 cx cy r rx ry width height d points',
    'fill fill-opacity fill-rule stroke stroke-width stroke-opacity stroke-dasharray',
    'stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit',
    'marker-start marker-mid marker-end markerWidth markerHeight markerUnits refX refY orient',
    'font-family font-size font-weight font-style letter-spacing text-anchor dominant-baseline',
  ].join(' '),
);

const MARKUP =
  /<!--[\s\S]*?-->|<\?xml[^>]*\?>|<\/([\w:-]+)\s*>|<([\w:-]+)((?:\s+[\w:-]+\s*=\s*(?:"[^"<]*"|'[^'<]*'))*)\s*(\/?)>|[^<]+/y;
const ATTRIBUTE = /([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
const REFERENCE = /^\s*url\(\s*(["']?)#([^"'()\s]+)\1\s*\)\s*$/;
const DROPPED = words('xmlns font-family');
const ENTITIES: ReadonlyMap<string, string> = new Map([
  ['amp', '&'],
  ['lt', '<'],
  ['gt', '>'],
  ['quot', '"'],
  ['apos', "'"],
]);

class DrawingError extends Error {}

const stop = (text: string): never => {
  throw new DrawingError(`svg: ${text}`);
};

const decoded = (text: string): string =>
  text.replace(/&([^;\s]*);?/g, (whole, name: string) => {
    const code = /^#(?:x([\da-f]{1,6})|(\d{1,7}))$/i.exec(name);
    const point = code ? parseInt(code[1] ?? code[2] ?? '', code[1] === undefined ? 10 : 16) : 0;
    if (point > 0 && point <= 0x10ffff) return String.fromCodePoint(point);
    return ENTITIES.get(name) ?? stop(`the entity ${whole} is not known`);
  });

const attributesOf = (tag: string, text: string): Record<string, string> => {
  const attributes = Object.create(null) as Record<string, string>;
  for (const [, name = '', double, single] of text.matchAll(ATTRIBUTE)) {
    if (name in attributes) stop(`the element ${tag} has the attribute ${name} 2 times`);
    attributes[name] = decoded(double ?? single ?? '');
  }
  return attributes;
};

const parsed = (source: string): Open => {
  const top: Open = { tag: '', attributes: {}, children: [] };
  const open = [top];
  const pattern = new RegExp(MARKUP);
  while (pattern.lastIndex < source.length) {
    const at = pattern.lastIndex;
    const parent = open[open.length - 1] ?? top;
    const found = pattern.exec(source);
    if (found === null) return stop(`the text is not a correct SVG at character ${at}`);
    const [whole, closed, tag, attributes = '', alone] = found;
    if (tag !== undefined) {
      const element: Open = { tag, attributes: attributesOf(tag, attributes), children: [] };
      parent.children.push(element);
      if (alone === '') open.push(element);
      if (open.length > MAX_LEVELS + 1) stop(`the drawing has more than ${MAX_LEVELS} levels`);
    } else if (closed !== undefined) {
      if (parent === top || parent.tag !== closed)
        stop(`the element ${parent.tag || closed} is not closed`);
      open.pop();
    } else if (!whole.startsWith('<')) {
      if (parent !== top) parent.children.push(decoded(whole));
      else if (whole.trim() !== '') stop(`the text is not a correct SVG at character ${at}`);
    }
  }
  const last = open[open.length - 1];
  if (last !== undefined && last !== top) stop(`the element ${last.tag} is not closed`);
  const [root, ...others] = top.children;
  if (others.length > 0) stop('the text has more than 1 element at its top');
  return typeof root === 'object' && root.tag === 'svg'
    ? root
    : stop('the first element must be svg');
};

const everyElement = (node: Open): Open[] => [
  node,
  ...node.children.flatMap((child) => (typeof child === 'string' ? [] : everyElement(child))),
];

const wordsOf = (node: string | Open): string =>
  typeof node === 'string' ? node : node.children.map(wordsOf).join('');

const nameOf = (root: Open): string => {
  const title = root.children.find((child) => typeof child === 'object' && child.tag === 'title');
  return root.attributes['aria-label']?.trim() || wordsOf(title ?? '').trim();
};

const roleOf = (colours: Colours, value: string): string | undefined =>
  Object.entries(colours).find(([colour]) => colour.toLowerCase() === value.toLowerCase())?.[1];

const attributeProblem = (
  [name, value]: [string, string],
  colours: Colours,
  ids: ReadonlySet<string>,
): string | undefined => {
  if (!ATTRIBUTES.has(name)) return `the attribute ${name} is not permitted`;
  if (value === 'none') return undefined;
  if (COLOURS.has(name))
    return roleOf(colours, value) === undefined
      ? `the colour ${value.toLowerCase()} has no role in colours`
      : undefined;
  if (!REFERENCES.has(name)) return undefined;
  const id = REFERENCE.exec(value)?.[2];
  if (id === undefined) return `${name} must be none or url(#id)`;
  return ids.has(id)
    ? undefined
    : `${name} points to the id ${id}, which the drawing does not have`;
};

const hasSize = (viewBox: string): boolean => {
  const numbers = viewBox.trim().split(/[\s,]+/);
  const [, , width = 0, height = 0] = numbers.map(Number);
  return (
    numbers.length === 4 && numbers.every((n) => isFinite(Number(n))) && width > 0 && height > 0
  );
};

const problemsIn = (root: Open, colours: Colours): string[] => {
  const elements = everyElement(root);
  const named = elements.flatMap(({ attributes }) => attributes['id'] ?? []);
  const ids = new Set(named);
  const found = elements.flatMap((element) =>
    TAGS.has(element.tag)
      ? Object.entries(element.attributes).map((entry) => attributeProblem(entry, colours, ids))
      : [`the element ${element.tag} is not permitted`],
  );
  const seen = new Set<string>();
  for (const id of named) {
    if (seen.has(id)) found.push(`the drawing has the id ${id} more than 1 time`);
    seen.add(id);
  }
  if (nameOf(root) === '') found.push('the drawing needs a title or an aria-label');
  if (!hasSize(root.attributes['viewBox'] ?? ''))
    found.push('the drawing needs a viewBox with 4 numbers, so it can take the width of the page');
  return [...new Set(found)].flatMap((text) => (text === undefined ? [] : [`svg: ${text}`]));
};

export const drawingProblems = (svg: string, colours: Colours): string[] => {
  try {
    return problemsIn(parsed(svg), colours);
  } catch (error) {
    if (error instanceof DrawingError) return [error.message];
    throw error;
  }
};

const drawnAttribute = (
  [name, value]: [string, string],
  colours: Colours,
  newId: (id: string) => string,
): [string, string][] => {
  if (DROPPED.has(name)) return [];
  if (name === 'id') return [[name, newId(value)]];
  if (value === 'none') return [[name, value]];
  if (COLOURS.has(name)) return [[`data-${name}`, roleOf(colours, value) ?? '']];
  if (REFERENCES.has(name))
    return [[name, value.replace(REFERENCE, (_, _quote, id: string) => `url(#${newId(id)})`)]];
  return [[name, value]];
};

const drawn = (element: Open, colours: Colours, newId: (id: string) => string): DrawingElement => ({
  tag: element.tag,
  attributes: Object.fromEntries(
    Object.entries(element.attributes).flatMap((entry) => drawnAttribute(entry, colours, newId)),
  ),
  children: element.children
    .filter((child) => typeof child !== 'string' || WORDS.has(element.tag) || child.trim() !== '')
    .map((child) => (typeof child === 'string' ? child : drawn(child, colours, newId))),
});

export const drawingOf = (svg: string, colours: Colours, key: string): DrawingElement => {
  const source = parsed(svg);
  const [problem] = problemsIn(source, colours);
  if (problem !== undefined) throw new DrawingError(problem);
  const ids = everyElement(source).flatMap(({ attributes }) => attributes['id'] ?? []);
  const places = new Map(ids.map((id, i) => [id, i]));
  const root = drawn(source, colours, (id) => `${key}-${places.get(id)}`);
  const fill = source.attributes['fill'] === undefined ? { 'data-fill': 'text' } : {};
  return {
    ...root,
    attributes: {
      ...root.attributes,
      ...fill,
      class: 'ui-diagram',
      role: 'img',
      'aria-label': nameOf(source),
    },
  };
};
