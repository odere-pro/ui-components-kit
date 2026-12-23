const HEX = /^#(?:[\da-f]{3}|[\da-f]{6})$/i;

export const rgbOf = (hex: string): string => {
  if (!HEX.test(hex.trim())) throw new Error(`"${hex}" is not a hex colour`);
  const clean = hex.trim().replace('#', '');
  const value = Number.parseInt(
    clean.length === 3 ? [...clean].map((c) => c + c).join('') : clean,
    16,
  );
  return `rgb(${(value >> 16) & 255}, ${(value >> 8) & 255}, ${value & 255})`;
};

export const tokenOf = (name: string, element: Element = document.documentElement): string => {
  const value = getComputedStyle(element).getPropertyValue(name).trim();
  if (value === '') throw new Error(`no token "${name}" on the element`);
  return value;
};

export const tokenRgb = (name: string): string => rgbOf(tokenOf(name));

export const firstOf = <E extends Element>(root: Element, selector: string): E => {
  const element = root.querySelector<E>(selector);
  if (element === null) throw new Error(`no ${selector} in the story`);
  return element;
};

const channels = (rgb: string): number[] =>
  (rgb.match(/\d+(\.\d+)?/g) ?? []).slice(0, 3).map(Number);

const luminance = (rgb: number[]): number => {
  const [r = 0, g = 0, b = 0] = rgb.map((value) => {
    const unit = Math.min(255, value) / 255;
    return unit <= 0.04045 ? unit / 12.92 : ((unit + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

export const brighten = (rgb: string, ratio: number): number[] =>
  channels(rgb).map((value) => Math.min(255, value * ratio));

export const contrastOf = (first: number[], second: number[]): number => {
  const [light, dark] = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return ((light ?? 0) + 0.05) / ((dark ?? 0) + 0.05);
};

export const channelsOf = channels;

const rulesOf = (list: CSSRuleList): CSSRule[] =>
  [...list].flatMap((rule) =>
    'cssRules' in rule && !(rule instanceof CSSStyleRule)
      ? rulesOf((rule as CSSGroupingRule).cssRules)
      : [rule],
  );

export const ruleOf = (selector: string): CSSStyleDeclaration => {
  for (const sheet of [...document.styleSheets])
    for (const rule of rulesOf(sheet.cssRules))
      if (rule instanceof CSSStyleRule && rule.selectorText.split(/,\s*/).includes(selector))
        return rule.style;
  throw new Error(`no rule for ${selector}`);
};
