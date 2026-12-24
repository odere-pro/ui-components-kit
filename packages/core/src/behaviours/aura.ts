import { bindEach, bindOnce } from './shared/bind.ts';

const NOT_CONTENT = 'script, style, link, template, [data-ui-working], [data-part="aura"]';
const BOX = ':scope > [data-part="box"], :scope > * > [data-part="box"]';
const CLEAR = /^transparent$|^rgba\(.+, 0\)$|\/ 0\)$/;
const SIDES = ['Top', 'Right', 'Bottom', 'Left'] as const;
const EDGE = 'data-ui-aura-edge';
const NEAR = 1;

const wordsOf = (root: HTMLElement): HTMLElement | null =>
  root.querySelector<HTMLElement>(':scope > [data-ui-working] > span');

const insertWords = (words: HTMLElement, text: string): void => {
  const next = words.cloneNode(false);
  next.textContent = text;
  words.replaceWith(next);
};

export function writeWords(root: HTMLElement, text: string): void {
  const words = wordsOf(root);
  if (words && words.textContent !== text) insertWords(words, text);
}

export function setWorking(root: HTMLElement, text: string | undefined): void {
  if (text === undefined) {
    delete root.dataset.working;
    return;
  }
  writeWords(root, text);
  root.dataset.working = '';
}

const hasEdge = (style: CSSStyleDeclaration): boolean =>
  !CLEAR.test(style.backgroundColor) ||
  style.backgroundImage !== 'none' ||
  SIDES.every(
    (side) =>
      Number.parseFloat(style[`border${side}Width`]) > 0 &&
      !CLEAR.test(style[`border${side}Color`]),
  );

const fills = (outer: DOMRect, inner: DOMRect): boolean =>
  outer.width > 0 &&
  (['top', 'right', 'bottom', 'left'] as const).every(
    (side) => Math.abs(outer[side] - inner[side]) <= NEAR,
  );

const edgeOf = (part: Element): Element | undefined => {
  if (hasEdge(getComputedStyle(part))) return part;
  const place = part.getBoundingClientRect();
  const inner = [...part.children].find((one) => fills(place, one.getBoundingClientRect()));
  return inner && edgeOf(inner);
};

const cornerOf = (part: Element): string =>
  getComputedStyle(part).borderTopLeftRadius.split(' ')[0] || '0px';

const contentOf = (root: HTMLElement): Element | undefined => {
  const content = [...root.children].filter((one) => !one.matches(NOT_CONTENT));
  return content.length === 1 ? content[0] : undefined;
};

const lineOf = (corner: string, widths: number): string =>
  `calc(var(--ui-aura-width) * ${widths} + ${corner})`;

const fitBox = (box: HTMLElement): void => {
  if (hasEdge(getComputedStyle(box))) return;
  const edge = edgeOf(box);
  if (edge) box.style.borderRadius = lineOf(cornerOf(edge), 1);
};

const fit = (root: HTMLElement): void => {
  const box = root.querySelector<HTMLElement>(BOX);
  if (box) return fitBox(box);
  const content = contentOf(root);
  const edge = content && edgeOf(content);
  for (const old of root.querySelectorAll(`[${EDGE}]`))
    if (old.closest('[data-ui-aura]') === root) old.removeAttribute(EDGE);
  if (edge && edge !== content) edge.setAttribute(EDGE, '');
  root.toggleAttribute('data-no-edge', !edge);
  const seal = edge?.matches('[data-seal]') === true;
  root.toggleAttribute('data-seal-edge', seal);
  root.style.borderRadius = edge ? lineOf(cornerOf(edge), seal ? 2 : 1) : '';
};

export function bindAgentAura(root: HTMLElement): () => void {
  return bindOnce(root, () => {
    fit(root);
    let worked = root.dataset.working !== undefined;
    const started = new MutationObserver(() => {
      const works = root.dataset.working !== undefined;
      const starts = works && !worked;
      worked = works;
      if (works) fit(root);
      if (!starts) return;
      const words = wordsOf(root);
      if (words) insertWords(words, words.textContent);
    });
    started.observe(root, { attributes: true, attributeFilter: ['data-working'] });
    const sized = new ResizeObserver(() => fit(root));
    for (const part of root.children) if (!part.matches(NOT_CONTENT)) sized.observe(part);
    return () => {
      started.disconnect();
      sized.disconnect();
    };
  });
}

export const bindAgentAuras = (scope: ParentNode): (() => void) =>
  bindEach(scope, '[data-ui-aura]:not([data-ui-composer])', bindAgentAura);
