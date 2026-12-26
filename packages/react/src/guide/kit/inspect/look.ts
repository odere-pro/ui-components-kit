import { parseColour } from '../../../../../tokens/src/contrast.ts';
import { isShown, sides, type Side } from './boxes.ts';
import { isComponent, pieceName } from './names.ts';

export type Drawn = { element: Element; style: CSSStyleDeclaration; on: string };

const px = (value: string): number => Number.parseFloat(value) || 0;

const isSeen = (colour: string): boolean => {
  try {
    return parseColour(colour).a > 0;
  } catch {
    return true;
  }
};

export const borderSides = (style: CSSStyleDeclaration): Side[] =>
  sides.filter(
    (side) =>
      px(style.getPropertyValue(`border-${side}-width`)) > 0 &&
      isSeen(style.getPropertyValue(`border-${side}-color`)),
  );

const hasFill = ({ backgroundColor }: CSSStyleDeclaration): boolean => isSeen(backgroundColor);

const hasBox = (style: CSSStyleDeclaration): boolean =>
  hasFill(style) || borderSides(style).length === sides.length;

const draws = (style: CSSStyleDeclaration): boolean =>
  hasFill(style) || borderSides(style).length > 0;

const layersOf = (element: Element): CSSStyleDeclaration[] => {
  const pseudo = ['::before', '::after']
    .map((name) => getComputedStyle(element, name))
    .filter(({ content, position }) => !/^(none|normal)$/.test(content) && position === 'absolute');
  return [getComputedStyle(element), ...pseudo];
};

const ownLook = (element: Element): CSSStyleDeclaration | undefined =>
  layersOf(element).find(draws);

const innerLooks = (element: Element): Drawn[] =>
  [...element.children]
    .filter((child) => !(child instanceof SVGElement) && isShown(child))
    .flatMap((child) => {
      const style = ownLook(child);
      return style === undefined
        ? innerLooks(child)
        : [{ element: child, style, on: ` on the ${pieceName(child)}` }];
    });

export const looksOf = (element: Element): Drawn[] => {
  const own = ownLook(element);
  const plain = { element, style: own ?? getComputedStyle(element), on: '' };
  if (own !== undefined || !isComponent(element)) return [plain];
  const inner = innerLooks(element);
  const boxes = inner.filter(({ style }) => hasBox(style));
  if (inner.length === 0) return [plain];
  return boxes.length === 0 ? inner : boxes;
};

const areaOf = (element: Element): number => {
  const { width, height } = element.getBoundingClientRect();
  return width * height;
};

export const startAt = (element: Element): Element => {
  const [first, ...others] = looksOf(element).filter(({ style }) => hasBox(style));
  if (first === undefined) return element;
  return others.reduce(
    (largest, { element: other }) => (areaOf(other) > areaOf(largest) ? other : largest),
    first.element,
  );
};
