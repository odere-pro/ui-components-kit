const cssStates: readonly (readonly [css: string, shown: string])[] = [
  [':focus-visible', 'focus'],
  [':hover', 'hover'],
  [':active', 'pressed'],
];

const withState = (selector: string, [css, shown]: readonly [string, string]): string =>
  selector.replaceAll(new RegExp(`${css}(?![\\w-])`, 'g'), `:is([data-show~='${shown}'] *)`);

export const shownSelector = (selector: string): string | undefined => {
  const shown = cssStates.reduce(withState, selector);
  return shown === selector ? undefined : shown;
};

const blockOf = (rule: CSSRule): string | undefined => {
  if (rule instanceof CSSLayerBlockRule) return `@layer ${rule.name}`;
  if (rule instanceof CSSMediaRule) return `@media ${rule.conditionText}`;
  if (rule instanceof CSSContainerRule) return `@container ${rule.conditionText}`;
  return undefined;
};

const shownRules = (rules: CSSRuleList): string =>
  [...rules]
    .map((rule) => {
      if (rule instanceof CSSStyleRule) {
        const selector = shownSelector(rule.selectorText);
        return selector === undefined ? '' : `${selector} { ${rule.style.cssText} }`;
      }
      const block = blockOf(rule);
      if (block === undefined) return '';
      const inner = shownRules((rule as CSSGroupingRule).cssRules);
      return inner === '' ? '' : `${block} { ${inner} }`;
    })
    .join('');

export const bindShownStates = (page: Document): (() => void) => {
  const shown = new CSSStyleSheet();
  const update = (): void =>
    shown.replaceSync([...page.styleSheets].map((sheet) => shownRules(sheet.cssRules)).join(''));
  const observer = new MutationObserver(update);
  page.adoptedStyleSheets = [...page.adoptedStyleSheets, shown];
  observer.observe(page.head, { childList: true, characterData: true, subtree: true });
  page.addEventListener('load', update, true);
  update();
  return () => {
    observer.disconnect();
    page.removeEventListener('load', update, true);
    page.adoptedStyleSheets = page.adoptedStyleSheets.filter((sheet) => sheet !== shown);
  };
};
