export type Attribute = {
  readonly name: string;
  readonly start: number;
  readonly end: number;
  readonly text: string;
};

export type Tag = {
  readonly start: number;
  readonly nameEnd: number;
  readonly end: number;
  readonly attributes: readonly Attribute[];
};

const QUOTES = ['"', "'", '`'];

const afterQuote = (source: string, from: number): number => {
  const quote = source[from];
  let at = from + 1;
  while (at < source.length && source[at] !== quote) at += source[at] === '\\' ? 2 : 1;
  return at + 1;
};

const afterBraces = (source: string, from: number): number => {
  let depth = 0;
  let at = from;
  while (at < source.length) {
    const sign = source[at] ?? '';
    if (QUOTES.includes(sign)) {
      at = afterQuote(source, at);
      continue;
    }
    if (sign === '{') depth += 1;
    if (sign === '}') depth -= 1;
    at += 1;
    if (depth === 0) return at;
  }
  return at;
};

const attributeAt = (source: string, start: number): Attribute => {
  if (source[start] === '{') {
    const end = afterBraces(source, start);
    return { name: '', start, end, text: source.slice(start, end) };
  }
  let at = start;
  while (/[^\s=/>]/.test(source[at] ?? '>')) at += 1;
  const name = source.slice(start, at);
  if (source[at] !== '=') return { name, start, end: at, text: '' };
  const from = at + 1;
  const end = source[from] === '{' ? afterBraces(source, from) : afterQuote(source, from);
  return { name, start, end, text: source.slice(from, end) };
};

export const tagOf = (source: string, name: string): Tag | undefined => {
  const start = source.search(new RegExp(`<${name}(?=[\\s/>])`));
  if (start === -1) return undefined;
  const nameEnd = start + name.length + 1;
  const attributes: Attribute[] = [];
  let at = nameEnd;
  while (at < source.length) {
    const sign = source[at] ?? '';
    if (/\s/.test(sign)) {
      at += 1;
      continue;
    }
    if (sign === '>' || sign === '/') return { start, nameEnd, end: at, attributes };
    const attribute = attributeAt(source, at);
    attributes.push(attribute);
    at = attribute.end;
  }
  return undefined;
};
