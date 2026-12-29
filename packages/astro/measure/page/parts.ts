import { elementsOf, isShown, nameOf, textsOf, type Finding, type Text } from './dom.ts';

const LEAST_TARGET = 24;
const CONTROLS = 'a[href], button, input, select, textarea, summary, [tabindex="0"]';
const ICONS = 'svg[viewBox]:not(svg svg)';
const LIVE_REGIONS = '[role="status"], [role="alert"], [aria-live]';
const DRAWN = 'path, rect, circle, line, polyline, polygon, ellipse, text, use';

const find = (fault: string, element: Element, detail = ''): Finding => ({
  fault,
  element: nameOf(element),
  detail,
});

const isInline = (element: Element): boolean => getComputedStyle(element).display === 'inline';

const isInSentence = (element: Element): boolean => {
  if (!isInline(element) || element.parentElement === null) return false;
  const hasText = [...element.parentElement.childNodes].some(
    (node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim(),
  );
  return hasText || isInSentence(element.parentElement);
};

const targetOf = (element: Element): Element =>
  element.matches('[type="checkbox"], [type="radio"]')
    ? (element.closest('label') ?? element)
    : element;

const waitsForText = (element: Element): boolean =>
  [element, ...elementsOf(element)].some((e) => e.matches(LIVE_REGIONS)) &&
  textsOf(element).length === 0;

const sizeFindings = (elements: Element[]): Finding[] =>
  elements.flatMap((element) => {
    if (element instanceof HTMLImageElement && element.naturalWidth === 0)
      return [find('an image did not load', element, element.src.slice(0, 60))];
    if (!isShown(element)) return [];
    const { width, height } = element.getBoundingClientRect();
    const size = `${width.toFixed(1)} x ${height.toFixed(1)} px`;
    if (element.matches(ICONS) && (width < 4 || height < 4))
      return [find('an icon has no size', element, size)];
    if (element.matches(ICONS) && element.querySelector(DRAWN) === null)
      return [find('an icon is empty', element)];
    if (element.matches('[class*="ui-"]') && (width < 1 || height < 1))
      return waitsForText(element) ? [] : [find('a part has no size', element, size)];
    if (!element.matches(CONTROLS) || isInSentence(element)) return [];
    const target = targetOf(element).getBoundingClientRect();
    if (Math.min(target.width, target.height) >= LEAST_TARGET) return [];
    return [find('a control is too small', element, size)];
  });

const fontFindings = (texts: Text[]): Finding[] => {
  const plain = (family: string) => family.replace(/["']/g, '').trim();
  const loaded = new Set(
    [...document.fonts].filter(({ status }) => status === 'loaded').map((f) => plain(f.family)),
  );
  return texts.flatMap(({ parent, label }) => {
    const family = plain(getComputedStyle(parent).fontFamily.split(',')[0] ?? '');
    return loaded.has(family) ? [] : [find('a font did not load', parent, `${family} ${label}`)];
  });
};

const styleRulesOf = (rules: CSSRuleList): CSSStyleRule[] =>
  [...rules].flatMap((rule) => {
    const nested = 'cssRules' in rule ? styleRulesOf(rule.cssRules as CSSRuleList) : [];
    return rule instanceof CSSStyleRule ? [rule, ...nested] : nested;
  });

const KEPT = 'not|is|where|has|nth|first|last|only|dir|root|empty|checked';
const STATE = `::?(?!${KEPT})[\\w-]+(?:\\([\\w-]+\\))?`;
const STATES_IN_BRACKETS = new RegExp(`:(?:not|is|where|has)\\((?:${STATE}[,\\s]*)+\\)`, 'g');
const STATES = new RegExp(STATE, 'g');

const EMPTY_PLACES: readonly (readonly [RegExp, string])[] = [
  [/\(\s*,\s*/g, '('],
  [/,\s*(?=[,)]|$)/g, ''],
  [/:(?:not|is|where|has)\(\s*\)/g, ''],
];

const withoutEmptyPlaces = (selector: string): string => {
  const next = EMPTY_PLACES.reduce((text, [found, put]) => text.replace(found, put), selector);
  return next === selector ? selector : withoutEmptyPlaces(next);
};

const withoutStates = (selector: string): string =>
  withoutEmptyPlaces(
    selector
      .replace(STATES_IN_BRACKETS, '')
      .replace(STATES, (_, at: number, text: string) =>
        /[^,\s]\s+$|[>+~]\s*$/.test(text.slice(0, at)) ? '*' : '',
      ),
  );

const elementOf = (root: Element, selector: string): Element | null =>
  root.querySelector(withoutStates(selector) || '*');

const NO_FALLBACK = /var\(\s*(--[\w-]+)\s*\)/g;

const variableFindings = (root: Element): Finding[] =>
  [...document.styleSheets]
    .flatMap((sheet) => styleRulesOf(sheet.cssRules))
    .filter(({ selectorText }) => selectorText.includes('.ui-'))
    .flatMap(({ selectorText, style }) => {
      const names = new Set([...style.cssText.matchAll(NO_FALLBACK)].map(([, name = '']) => name));
      const element = names.size > 0 ? elementOf(root, selectorText) : null;
      if (element === null) return [];
      const computed = getComputedStyle(element);
      return [...names]
        .filter((name) => computed.getPropertyValue(name).trim() === '')
        .map((name) => find('a variable has no value', element, name));
    });

export const partFindings = (root: Element, elements: Element[], texts: Text[]): Finding[] => [
  ...sizeFindings(elements),
  ...fontFindings(texts),
  ...variableFindings(root),
];
