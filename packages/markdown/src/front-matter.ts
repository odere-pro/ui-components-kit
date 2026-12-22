const OPEN = /^---[ \t]*\r?\n/;
const CLOSE = /^---[ \t]*(?:\r?\n|$)/m;

export function splitFrontMatter(text: string): { frontMatter: string; body: string } {
  const plain = text.startsWith('\uFEFF') ? text.slice(1) : text;
  const open = OPEN.exec(plain);
  if (open === null) return { frontMatter: '', body: plain };
  const rest = plain.slice(open[0].length);
  const close = CLOSE.exec(rest);
  if (close === null) return { frontMatter: '', body: plain };
  return {
    frontMatter: rest.slice(0, close.index).trimEnd(),
    body: rest.slice(close.index + close[0].length),
  };
}
