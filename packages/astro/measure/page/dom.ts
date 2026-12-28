export type Finding = { fault: string; element: string; detail: string };

export type Text = {
  node: globalThis.Text;
  parent: Element;
  words: DOMRect[];
  label: string;
  svg: boolean;
};

const SKIPPED = 'script, style, template, link, option';

export const storyRoot = (): HTMLElement => {
  const root = document.querySelector<HTMLElement>('#storybook-root');
  if (root === null) throw new Error('No story root on the page');
  return root;
};

export const nameOf = (element: Element): string => {
  const own = (e: Element) =>
    e.tagName.toLowerCase() + (e.classList[0] ? `.${e.classList[0]}` : '');
  const part = element.closest('[class*="ui-"]');
  return part === null || part === element ? own(element) : `${own(part)} > ${own(element)}`;
};

export const ancestorsOf = (element: Element): Element[] => {
  const chain: Element[] = [];
  for (let e: Element | null = element; e && e !== storyRoot(); e = e.parentElement) chain.push(e);
  return chain;
};

const isVisuallyHidden = (element: Element): boolean =>
  ancestorsOf(element).some((e) => {
    const box = e as HTMLElement;
    return (
      box.offsetWidth <= 1 &&
      box.offsetHeight <= 1 &&
      box.offsetWidth + box.offsetHeight > 0 &&
      getComputedStyle(e).overflow !== 'visible'
    );
  });

export const isShown = (element: Element): boolean =>
  element.checkVisibility({ visibilityProperty: true, opacityProperty: true }) &&
  !isVisuallyHidden(element);

export const isDrawn = (element: Element): boolean => {
  const { width, height } = element.getBoundingClientRect();
  return element instanceof HTMLImageElement || (isShown(element) && width > 0 && height > 0);
};

export const elementsOf = (root: Element): Element[] =>
  [...root.querySelectorAll('*')].filter((e) => !e.matches(SKIPPED));

const wordsOf = (node: globalThis.Text): DOMRect[] =>
  [...node.data.matchAll(/\S+/g)].flatMap(({ index, 0: word }) => {
    const range = document.createRange();
    range.setStart(node, index);
    range.setEnd(node, index + word.length);
    return [...range.getClientRects()].filter(({ width }) => width > 0.5);
  });

const hasFullText = (element: Element): boolean => {
  const name = element.closest('[aria-hidden="true"]');
  const others = [...(name?.parentElement?.children ?? [])].filter((other) => other !== name);
  return others
    .flatMap((other) => [...other.querySelectorAll('*')])
    .some(({ textContent }) => textContent?.trim() === name?.textContent?.trim());
};

const hasFullTitle = (element: Element): boolean => {
  const named = element.closest<HTMLElement>('[title]');
  return named !== null && named.title.trim() === named.textContent?.trim();
};

const shortenedBoxOf = (element: Element): Element | undefined =>
  element.closest('details:not([open]) > summary') || hasFullText(element) || hasFullTitle(element)
    ? ancestorsOf(element).find((e) => {
        const { textOverflow, overflowX } = getComputedStyle(e);
        return textOverflow === 'ellipsis' && overflowX !== 'visible';
      })
    : undefined;

const inside = (box: DOMRect, word: DOMRect): DOMRect => {
  const left = Math.max(box.left, word.left);
  const right = Math.min(box.right, word.right);
  return new DOMRect(left, word.top, Math.max(0, right - left), word.height);
};

const shownWordsOf = (node: globalThis.Text, parent: Element): DOMRect[] => {
  const box = shortenedBoxOf(parent)?.getBoundingClientRect();
  const words = wordsOf(node);
  if (box === undefined) return words;
  const seen = words.map((word) => inside(box, word)).filter(({ width }) => width > 0.5);
  return seen.length === 0 ? words : seen;
};

export const textsOf = (root: Element): Text[] => {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const texts: Text[] = [];
  while (walker.nextNode()) {
    const node = walker.currentNode as globalThis.Text;
    const parent = node.parentElement;
    if (parent === null || node.data.trim() === '' || parent.closest(SKIPPED)) continue;
    if (!isShown(parent)) continue;
    const words = shownWordsOf(node, parent);
    const label = `"${node.data.trim().slice(0, 30)}"`;
    if (words.length > 0)
      texts.push({ node, parent, words, label, svg: parent.closest('svg') !== null });
  }
  return texts;
};

export const scrollBoxOf = (element: Element): Element | undefined =>
  ancestorsOf(element).find((e) => ['auto', 'scroll'].includes(getComputedStyle(e).overflowX));
