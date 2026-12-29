export interface AdviceSection {
  readonly title: string;
  readonly items: readonly string[];
}

export interface Advice {
  readonly description: string;
  readonly sections: readonly AdviceSection[];
}

export type Piece =
  | { readonly kind: 'text' | 'code'; readonly text: string }
  | { readonly kind: 'part'; readonly text: string; readonly name: string };

export type Entry = {
  readonly id: string;
  readonly type: string;
  readonly importPath?: string;
};

export const ADVICE_FILE = 'advice.json';

export const TITLES = ['Use it when', 'Use something else when', 'Needs', 'Mistakes'] as const;

const ITEM = /(?:^|\n)- /;
const WORDS = /`([^`]*)`|"[^"`]*"|\b[A-Z]\w*/g;
const FOLDER = /\/src\/components\/(\w+)\//;

export const adviceOf = (page: string): Advice => {
  const [head = '', ...parts] = page.split(/^## /m);
  const bodyOf = (title: string): string =>
    parts
      .find((part) => part.startsWith(`${title}\n`))
      ?.slice(title.length)
      .trim() ?? '';
  return {
    description: head.trim().split('\n\n')[1] ?? '',
    sections: TITLES.map((title) => ({
      title,
      items: bodyOf(title).split(ITEM).filter(Boolean),
    })).filter(({ items }) => items.length > 0),
  };
};

const pieceOf = (word: string, code: string | undefined, names: readonly string[]): Piece => {
  if (code !== undefined) return { kind: 'code', text: code };
  const name = [word, word.replace(/s$/, '')].find((known) => names.includes(known));
  return name === undefined ? { kind: 'text', text: word } : { kind: 'part', text: word, name };
};

export const piecesOf = (text: string, names: readonly string[]): Piece[] => {
  const pieces: Piece[] = [];
  const add = (piece: Piece) => {
    const last = pieces.at(-1);
    if (piece.text === '') return;
    if (piece.kind === 'text' && last?.kind === 'text')
      pieces[pieces.length - 1] = { kind: 'text', text: last.text + piece.text };
    else pieces.push(piece);
  };
  let end = 0;
  for (const match of text.matchAll(WORDS)) {
    add({ kind: 'text', text: text.slice(end, match.index) });
    add(pieceOf(match[0], match[1], names));
    end = match.index + match[0].length;
  }
  add({ kind: 'text', text: text.slice(end) });
  return pieces;
};

export const componentAt = (importPath = ''): string | undefined => FOLDER.exec(importPath)?.[1];

export const storyOf = (name: string, entries: readonly Entry[]): string | undefined => {
  const own = entries.filter(
    ({ type, importPath }) => type === 'story' && componentAt(importPath) === name,
  );
  return (own.find(({ importPath }) => importPath?.includes('/example/')) ?? own[0])?.id;
};
