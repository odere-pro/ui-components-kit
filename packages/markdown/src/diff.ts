import type { DiffLine } from './types.ts';

const isFileLine = (lines: readonly string[], at: number): boolean =>
  (lines[at]?.startsWith('--- ') === true && lines[at + 1]?.startsWith('+++ ') === true) ||
  (lines[at]?.startsWith('+++ ') === true && lines[at - 1]?.startsWith('--- ') === true);

const isHeadLine = (line: string): boolean => /^(?:@@ |diff |index |\\ )/.test(line);

export function readDiff(text: string): DiffLine[] {
  const lines = text.split('\n');
  const found = lines.map((line, at): DiffLine & { head: boolean } => {
    if (isHeadLine(line) || isFileLine(lines, at))
      return { change: 'same', text: line, head: true };
    if (line.startsWith('+')) return { change: 'added', text: line.slice(1), head: false };
    if (line.startsWith('-')) return { change: 'removed', text: line.slice(1), head: false };
    return { change: 'same', text: line, head: false };
  });
  const same = found.filter((line) => line.change === 'same' && !line.head && line.text !== '');
  const spaced = same.every((line) => line.text.startsWith(' '));
  return found.map(({ change, text: value, head }) => ({
    change,
    text: spaced && change === 'same' && !head ? value.slice(1) : value,
  }));
}
