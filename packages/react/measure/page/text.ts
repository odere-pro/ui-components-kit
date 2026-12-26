import { ancestorsOf, nameOf, scrollBoxOf, storyRoot, type Finding, type Text } from './dom.ts';

const SLACK = 1;

const edgesOf = (words: DOMRect[]) => ({
  left: Math.min(...words.map((word) => word.left)),
  right: Math.max(...words.map((word) => word.right)),
  top: Math.min(...words.map((word) => word.top)),
  bottom: Math.max(...words.map((word) => word.bottom)),
});

const lineSlack = ({ parent, words }: Text): number => {
  const line = Number.parseFloat(getComputedStyle(parent).lineHeight);
  const glyph = words[0]?.height ?? 0;
  return Math.max(0, (glyph - (Number.isNaN(line) ? glyph : line)) / 2) + 2;
};

const blockOf = (element: Element): Element | undefined =>
  ancestorsOf(element).find((e) => getComputedStyle(e).display !== 'inline');

const CLIPS = ['hidden', 'clip'];

const cutText = (text: Text): Finding[] => {
  const edges = edgesOf(text.words);
  const slack = lineSlack(text);
  for (const box of ancestorsOf(text.parent)) {
    const { overflowX, overflowY } = getComputedStyle(box);
    const { left, right, top, bottom } = box.getBoundingClientRect();
    const element = nameOf(text.parent);
    const detail = `${text.label} in ${nameOf(box)}`;
    if (CLIPS.includes(overflowX) && (edges.right > right + SLACK || edges.left < left - SLACK))
      return [{ fault: 'text is cut at the side', element, detail }];
    if (CLIPS.includes(overflowY) && (edges.bottom > bottom + slack || edges.top < top - slack))
      return [{ fault: 'text is cut at the top or the bottom', element, detail }];
    if (['auto', 'scroll'].includes(overflowX)) return [];
  }
  return [];
};

const spilledText = (text: Text): Finding[] => {
  const block = blockOf(text.parent);
  if (block === undefined || text.svg || scrollBoxOf(text.parent)) return [];
  const { overflowX } = getComputedStyle(block);
  if (overflowX !== 'visible') return [];
  const edges = edgesOf(text.words);
  const box = block.getBoundingClientRect();
  const slack = lineSlack(text);
  const element = nameOf(text.parent);
  const findings: Finding[] = [];
  if (edges.right > box.right + SLACK || edges.left < box.left - SLACK)
    findings.push({ fault: 'text spills out at the side', element, detail: text.label });
  if (edges.bottom > box.bottom + slack || edges.top < box.top - slack)
    findings.push({
      fault: 'text spills out at the top or the bottom',
      element,
      detail: text.label,
    });
  return findings;
};

const sticksOver = (element: Element): boolean =>
  ancestorsOf(element).some((e) => ['fixed', 'sticky'].includes(getComputedStyle(e).position));

const overlaps = (a: DOMRect, b: DOMRect): boolean => {
  const width = Math.min(a.right, b.right) - Math.max(a.left, b.left);
  const height = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
  return width > 2 && height > Math.min(a.height, b.height) * 0.4;
};

const boundsOf = ({ words }: Text): DOMRect => {
  const { left, right, top, bottom } = edgesOf(words);
  return new DOMRect(left, top, right - left, bottom - top);
};

const shareALayer = (first: Element, second: Element): boolean =>
  scrollBoxOf(first) === scrollBoxOf(second) && sticksOver(first) === sticksOver(second);

const overlappingTexts = (texts: Text[]): Finding[] => {
  const bounds = texts.map(boundsOf);
  return texts.flatMap((first, index) =>
    texts
      .slice(index + 1)
      .filter(
        (second, step) =>
          overlaps(bounds[index] as DOMRect, bounds[index + 1 + step] as DOMRect) &&
          first.words.some((a) => second.words.some((b) => overlaps(a, b))) &&
          shareALayer(first.parent, second.parent),
      )
      .map((second) => ({
        fault: 'texts are over each other',
        element: nameOf(first.parent),
        detail: `${first.label} and ${second.label}`,
      })),
  );
};

const pageScroll = (): Finding[] => {
  const { scrollWidth, clientWidth } = document.documentElement;
  if (scrollWidth <= clientWidth) return [];
  const detail = `${scrollWidth} px in ${clientWidth} px`;
  return [{ fault: 'the page scrolls sideways', element: nameOf(storyRoot()), detail }];
};

export const textFindings = (texts: Text[]): Finding[] => [
  ...pageScroll(),
  ...texts.flatMap((text) => [...cutText(text), ...spilledText(text)]),
  ...overlappingTexts(texts),
];
