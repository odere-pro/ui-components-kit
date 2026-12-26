import { composite, parseColour } from '../../../../../tokens/src/contrast.ts';
import { colourOf, pixelsOf, tokensOf, typeRoles, type Look, type TypeRole } from '../tokens.ts';
import { boxOf, nextTo, rounded, sides, spaceInside, type Side } from './boxes.ts';
import { gapTexts } from './gap-text.ts';
import { borderSides, looksOf, type Drawn } from './look.ts';
import { nameOf } from './names.ts';
import { namesInStyle, prefer } from './style-names.ts';

export type Value = { text: string; token?: string | undefined; colour?: string };
export type Fact = { term: string; mark?: 'padding' | 'gap'; values: Value[] };

const NONE: Value = { text: 'None' };

const orNone = (values: Value[]): Value[] => (values.length === 0 ? [NONE] : values);

const different = (values: Value[]): Value[] => [
  ...new Map(values.map((value) => [value.text, value])).values(),
];

const px = (value: string): number => Number.parseFloat(value) || 0;
const size = (value: number): string => `${String(rounded(value))} px`;

const tokenOf = (value: number, groups: readonly string[], named: readonly string[] = []) =>
  prefer(
    groups.flatMap((group) => tokensOf(group)).filter((path) => pixelsOf(path) === rounded(value)),
    named,
  );

const isSame = (first: string, second: string): boolean => {
  const [a, b] = [parseColour(first), parseColour(second)];
  return a.r === b.r && a.g === b.g && a.b === b.b && Math.abs(a.a - b.a) < 0.005;
};

const colourValue = (colour: string, named: readonly string[], look: Look): Value => {
  try {
    if (parseColour(colour).a === 0) return { text: 'None: you see what is behind it' };
    const same = tokensOf('color').filter((path) => isSame(colourOf(path, look), colour));
    const solid = parseColour(colour).a === 1;
    const text = solid ? composite(colour, colourOf('color.page', look)) : colour;
    return { text, token: prefer(same, named), colour };
  } catch {
    return { text: colour, colour };
  }
};

const textColour = (element: Element, look: Look): Value => {
  let named: string[] = [];
  for (let at: Element | null = element; at !== null && named.length === 0; at = at.parentElement)
    named = namesInStyle(at, 'color');
  return colourValue(getComputedStyle(element).color, named, look);
};

const where: Readonly<Record<string, string>> = {
  'top right bottom left': 'on each side',
  'right left': 'left and right',
  'top bottom': 'top and bottom',
};

const paddingValues = (element: Element): Value[] => {
  const spaces = sides.map((side) => ({ side, space: spaceInside(element, side) }));
  const values = [...new Set(spaces.map(({ space }) => space))].filter((space) => space > 0);
  return values.map((space) => {
    const at = spaces.filter((each) => each.space === space).map(({ side }) => side);
    const place = where[at.join(' ')] ?? at.join(', ');
    return { text: `${size(space)} ${place}`, token: tokenOf(space, ['space']) };
  });
};

const gapValues = (element: Element): Value[] =>
  gapTexts(element).map(({ space, text }) => ({
    text: `${size(space)} ${text}`,
    token: tokenOf(space, ['space']),
  }));

const placeWords: Readonly<Record<Side, string>> = {
  top: 'above',
  right: 'on the right',
  bottom: 'below',
  left: 'on the left',
};

const nextValues = (element: Element, root: Element): Value[] =>
  sides.flatMap((side) => {
    const next = nextTo(element, root, side);
    if (next === undefined) return [];
    const to = next.edge ? `the edge of ${nameOf(next.to, root)}` : nameOf(next.to, root);
    const token = tokenOf(next.size, ['space']);
    return [{ text: `${size(next.size)} ${placeWords[side]}, to ${to}`, token }];
  });

const holdsText = (element: Element): boolean =>
  [...element.childNodes].some(
    (node) => node.nodeType === Node.TEXT_NODE && (node.textContent ?? '').trim() !== '',
  ) || element.matches('input:not([type="checkbox"], [type="radio"]), select, textarea');

const roleOf = (element: Element): Value => {
  const style = getComputedStyle(element);
  const numbers = {
    size: px(style.fontSize),
    lineHeight: px(style.lineHeight),
    weight: px(style.fontWeight),
  };
  const spacing = px(style.letterSpacing) / numbers.size;
  const away = (role: TypeRole): number => Math.abs(role.lineHeight - numbers.lineHeight);
  const [role] = typeRoles
    .filter((each) => each.size === numbers.size && each.weight === numbers.weight)
    .filter((each) => Math.abs(each.letterSpacing - spacing) < 0.002)
    .sort((first, second) => away(first) - away(second));
  const text = `${size(numbers.size)}, line ${size(numbers.lineHeight)}, weight ${String(numbers.weight)}`;
  return { text: role ? `${role.name}: ${text}` : text, token: role?.token };
};

const fontValues = (element: Element): Value[] => {
  const texts = [element, ...element.querySelectorAll('*')].filter(
    (each) => holdsText(each) && each.closest('.ui-visually-hidden, option') === null,
  );
  return different(texts.map(roleOf));
};

const borderValue = ({ element, style, on }: Drawn, look: Look): Value => {
  const seen = borderSides(style);
  const [side] = seen;
  if (side === undefined)
    return px(style.borderTopWidth) > 0
      ? { text: `${size(px(style.borderTopWidth))}, see-through. The padding includes it` }
      : NONE;
  const width = size(px(style.getPropertyValue(`border-${side}-width`)));
  const colour = style.getPropertyValue(`border-${side}-color`);
  const properties = ['border', 'border-color', 'border-block-end', `border-${side}-color`];
  const value = colourValue(colour, namesInStyle(element, ...properties), look);
  const place = seen.length === sides.length ? '' : ` at the ${seen.join(', ')}`;
  return { ...value, text: `${width}${place}, ${value.text}${on}` };
};

const cornerValue = ({ element, style, on }: Drawn): Value => {
  const corner = px(style.borderTopLeftRadius);
  const named = namesInStyle(element, 'border-radius');
  return corner === 0
    ? { text: 'Square' }
    : { text: `${size(corner)}${on}`, token: tokenOf(corner, ['radius', 'space'], named) };
};

const fillValue = ({ element, style, on }: Drawn, look: Look): Value => {
  const named = namesInStyle(element, 'background', 'background-color');
  const value = colourValue(style.backgroundColor, named, look);
  return value.colour === undefined ? value : { ...value, text: `${value.text}${on}` };
};

export const factsOf = (element: Element, root: Element, look: Look): Fact[] => {
  const { left, top, right, bottom } = boxOf(element);
  const looks = looksOf(element);
  const named = namesInStyle(element, 'min-block-size', 'block-size', 'min-height', 'height');
  return [
    {
      term: 'Size',
      values: [
        { text: `${size(Math.round(right - left))} wide` },
        {
          text: `${size(Math.round(bottom - top))} high`,
          token: tokenOf(bottom - top, ['height', 'size'], named),
        },
      ],
    },
    { term: 'Padding', mark: 'padding', values: orNone(paddingValues(element)) },
    { term: 'Gap inside', mark: 'gap', values: orNone(gapValues(element)) },
    { term: 'Gap outside', mark: 'gap', values: orNone(nextValues(element, root)) },
    { term: 'Corner', values: different(looks.map(cornerValue)) },
    { term: 'Border', values: different(looks.map((each) => borderValue(each, look))) },
    { term: 'Font', values: orNone(fontValues(element)) },
    { term: 'Text colour', values: [textColour(element, look)] },
    { term: 'Fill', values: different(looks.map((each) => fillValue(each, look))) },
  ];
};
