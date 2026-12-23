import { gapsIn, rounded, type Gap, type Item } from './boxes.ts';
import { pieceName, shortText, standIn } from './names.ts';

const nameOf = ({ element }: Item): string => {
  if (element === undefined) return 'text';
  const name = pieceName(standIn(element) ?? element);
  return name === 'title and text' ? 'text' : name;
};

const withText = (item: Item): string =>
  `${nameOf(item)}${item.element === undefined ? '' : shortText(item.element)}`;

const manyOf = (name: string): string => (name.endsWith('s') ? name : `${name}s`);

const textOf = (gaps: readonly Gap[]): string => {
  const pieces = new Set(gaps.flatMap(({ first, second }) => [first.element, second.element]));
  const names = new Set(gaps.flatMap(({ first, second }) => [nameOf(first), nameOf(second)]));
  const [name = ''] = names;
  if (gaps.length > 1 && names.size === 1)
    return `between the ${String(pieces.size)} ${manyOf(name)}`;
  const pairs = [
    ...new Set(gaps.map(({ first, second }) => `${withText(first)} to ${withText(second)}`)),
  ];
  const [gap] = gaps;
  if (pairs.length === 1 && gap !== undefined)
    return `between the ${withText(gap.first)} and the ${withText(gap.second)}`;
  return `in ${String(pairs.length)} places: ${pairs.join(', ')}`;
};

export const gapTexts = (element: Element): { space: number; text: string }[] => {
  const gaps = gapsIn(element);
  return [...new Set(gaps.map(({ size }) => rounded(size)))].map((space) => ({
    space,
    text: textOf(gaps.filter(({ size }) => rounded(size) === space)),
  }));
};
