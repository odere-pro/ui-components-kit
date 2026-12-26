export type Box = { left: number; top: number; right: number; bottom: number };
export type Item = { box: Box; element?: Element };
export type Side = 'top' | 'right' | 'bottom' | 'left';
export type Band = { of: 'padding' | 'gap' | 'next'; across: 'x' | 'y'; box: Box; size: number };
export type Gap = Band & { first: Item; second: Item };
export type Next = Band & { side: Side; to: Element; edge: boolean };

export const sides: readonly Side[] = ['top', 'right', 'bottom', 'left'];

const NEAR = 0.6;
const LONGEST = 145;

const px = (value: string): number => Number.parseFloat(value) || 0;

export const rounded = (value: number): number => {
  const whole = Math.round(value);
  return Math.abs(value - whole) < 0.1 ? whole : Math.round(value * 10) / 10;
};

export const boxOf = (element: Element): Box => {
  const { left, top, right, bottom } = element.getBoundingClientRect();
  return { left, top, right, bottom };
};

const isFree = ({ position }: CSSStyleDeclaration): boolean =>
  position === 'absolute' || position === 'fixed';

export const isShown = (element: Element): boolean => {
  const { width, height } = element.getBoundingClientRect();
  const { visibility } = getComputedStyle(element);
  return width > 1 && height > 1 && visibility !== 'hidden';
};

const laysOut = (parent: Element): boolean => /flex|grid/.test(getComputedStyle(parent).display);

const textItem = (node: Node): Item[] => {
  if (node.nodeType !== Node.TEXT_NODE || (node.textContent ?? '').trim() === '') return [];
  const range = document.createRange();
  range.selectNodeContents(node);
  const { left, top, right, bottom } = range.getBoundingClientRect();
  return right > left ? [{ box: { left, top, right, bottom } }] : [];
};

export const itemsOf = (parent: Element): Item[] =>
  [...parent.childNodes].flatMap((node): Item[] => {
    if (!(node instanceof Element)) return laysOut(parent) ? textItem(node) : [];
    const style = getComputedStyle(node);
    if (style.display === 'contents') return itemsOf(node);
    if (isFree(style) || !isShown(node)) return [];
    if (style.display.startsWith('inline') && !laysOut(parent)) return [];
    return [{ box: boxOf(node), element: node }];
  });

export const spaceInside = (element: Element, side: Side): number => {
  const style = getComputedStyle(element);
  return px(style.getPropertyValue(`padding-${side}`)) === 0
    ? 0
    : px(style.getPropertyValue(`padding-${side}`)) +
        px(style.getPropertyValue(`border-${side}-width`));
};

export const paddingsOf = (element: Element): Band[] => {
  const box = boxOf(element);
  const [top = 0, right = 0, bottom = 0, left = 0] = sides.map((side) =>
    spaceInside(element, side),
  );
  const middle = { top: box.top + top, bottom: box.bottom - bottom };
  const bands: Band[] = [
    { of: 'padding', across: 'y', size: top, box: { ...box, bottom: box.top + top } },
    {
      of: 'padding',
      across: 'x',
      size: right,
      box: { ...box, ...middle, left: box.right - right },
    },
    { of: 'padding', across: 'y', size: bottom, box: { ...box, top: box.bottom - bottom } },
    { of: 'padding', across: 'x', size: left, box: { ...box, ...middle, right: box.left + left } },
  ];
  return bands.filter(({ size }) => size > 0);
};

const between = (first: Box, second: Box): Band | undefined => {
  const top = Math.min(first.top, second.top);
  const bottom = Math.max(first.bottom, second.bottom);
  if (second.left >= first.right - NEAR && second.top < first.bottom)
    return {
      of: 'gap',
      across: 'x',
      size: second.left - first.right,
      box: { left: first.right, right: second.left, top, bottom },
    };
  if (second.top < first.bottom - NEAR) return undefined;
  return {
    of: 'gap',
    across: 'y',
    size: second.top - first.bottom,
    box: {
      left: Math.min(first.left, second.left),
      right: Math.max(first.right, second.right),
      top: first.bottom,
      bottom: second.top,
    },
  };
};

const setSpace = (parent: Element, first: Item, second: Item, across: 'x' | 'y'): number => {
  const style = getComputedStyle(parent);
  const margin = (item: Item, side: Side): number =>
    item.element === undefined
      ? 0
      : px(getComputedStyle(item.element).getPropertyValue(`margin-${side}`));
  return across === 'x'
    ? px(style.columnGap) + margin(first, 'right') + margin(second, 'left')
    : px(style.rowGap) + margin(first, 'bottom') + margin(second, 'top');
};

export const gapOf = (parent: Element, first: Item, second: Item): Band | undefined => {
  const band = between(first.box, second.box);
  if (band === undefined || band.size < 1 || band.size > LONGEST) return undefined;
  const isSet =
    !laysOut(parent) || band.size <= setSpace(parent, first, second, band.across) + NEAR;
  return isSet ? band : undefined;
};

const isBare = (element: Element): boolean => {
  const { backgroundColor, borderTopWidth } = getComputedStyle(element);
  return (
    sides.every((side) => spaceInside(element, side) === 0) &&
    px(borderTopWidth) === 0 &&
    /^rgba\(.*, 0\)$|^transparent$/.test(backgroundColor) &&
    laysOut(element)
  );
};

export const gapsIn = (element: Element): Gap[] => {
  const items = itemsOf(element);
  const own = items.slice(1).flatMap((item, index) => {
    const before = items[index];
    const band = before && gapOf(element, before, item);
    return band && before ? [{ ...band, first: before, second: item }] : [];
  });
  const inner = items.flatMap(({ element: child }) =>
    child !== undefined && isBare(child) ? gapsIn(child) : [],
  );
  return [...own, ...inner];
};

const edgeTo = (outer: Box, inner: Box, side: Side): number => Math.abs(outer[side] - inner[side]);

const cut = (box: Box, from: Box, across: 'x' | 'y'): Box =>
  across === 'x'
    ? { ...box, top: from.top, bottom: from.bottom }
    : { ...box, left: from.left, right: from.right };

const overlaps = (a: Box, b: Box, across: 'x' | 'y'): boolean =>
  across === 'x' ? a.top < b.bottom && b.top < a.bottom : a.left < b.right && b.left < a.right;

export const nextTo = (element: Element, root: Element, side: Side): Next | undefined => {
  const from = boxOf(element);
  const across = side === 'left' || side === 'right' ? 'x' : 'y';
  const after = side === 'right' || side === 'bottom';
  let current = element;
  while (current !== root && current.parentElement !== null) {
    const parent = current.parentElement;
    const here = { box: boxOf(current), element: current };
    const [near] = itemsOf(parent)
      .filter((item) => item.element !== current && overlaps(item.box, from, across))
      .filter(({ box }) =>
        after
          ? box[across === 'x' ? 'left' : 'top'] >= here.box[side] - NEAR
          : box[across === 'x' ? 'right' : 'bottom'] <= here.box[side] + NEAR,
      )
      .sort((a, b) => edgeTo(here.box, a.box, side) - edgeTo(here.box, b.box, side));
    if (near !== undefined) {
      const band = after ? gapOf(parent, here, near) : gapOf(parent, near, here);
      const to = near.element ?? parent;
      return (
        band && { ...band, of: 'next', side, to, edge: false, box: cut(band.box, from, across) }
      );
    }
    if (parent === root) return undefined;
    const outer = boxOf(parent);
    const space = spaceInside(parent, side);
    const free = edgeTo(outer, here.box, side);
    if (space > 0) {
      if (Math.abs(free - space) > NEAR) return undefined;
      const box = after
        ? { ...outer, [across === 'x' ? 'left' : 'top']: here.box[side] }
        : { ...outer, [across === 'x' ? 'right' : 'bottom']: here.box[side] };
      return {
        of: 'next',
        across,
        side,
        to: parent,
        edge: true,
        size: space,
        box: cut(box, from, across),
      };
    }
    if (free > NEAR) return undefined;
    current = parent;
  }
  return undefined;
};
