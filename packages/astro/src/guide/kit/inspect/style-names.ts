import { cssName, tokenPaths } from '../tokens.ts';

const paths = new Map(tokenPaths.map((path) => [cssName(path), path]));

const rulesIn = (list: CSSRuleList): CSSStyleRule[] =>
  [...list].flatMap((rule) => {
    if (rule instanceof CSSStyleRule) return [rule];
    if (rule instanceof CSSMediaRule && !matchMedia(rule.conditionText).matches) return [];
    return rule instanceof CSSGroupingRule ? rulesIn(rule.cssRules) : [];
  });

const allRules = (): CSSStyleRule[] =>
  [...document.styleSheets].flatMap((sheet) => {
    try {
      return rulesIn(sheet.cssRules);
    } catch {
      return [];
    }
  });

const fits = (element: Element, selector: string): boolean => {
  try {
    return element.matches(selector);
  } catch {
    return false;
  }
};

export const namesInStyle = (element: Element, ...properties: readonly string[]): string[] =>
  allRules()
    .filter((rule) => fits(element, rule.selectorText))
    .flatMap((rule) => properties.map((property) => rule.style.getPropertyValue(property)))
    .flatMap((value) => value.match(/--ui-[\w-]+/g) ?? [])
    .flatMap((name) => paths.get(name) ?? [])
    .reverse();

export const prefer = (options: readonly string[], named: readonly string[]): string | undefined =>
  named.find((path) => options.includes(path)) ?? options[0];
