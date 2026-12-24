export const MIN_HEIGHT = 900;

export const withFixedHeight = (value: string): string =>
  value.replace(
    /(-?\d*\.?\d+)[dsl]?vh\b/g,
    (_, share: string) => `${String((Number(share) * MIN_HEIGHT) / 100)}px`,
  );

const styleOf = (rule: CSSRule) => (rule instanceof CSSStyleRule ? rule.style : undefined);

const fixRules = (rules: CSSRuleList) => {
  for (const rule of rules) {
    const style = styleOf(rule);
    for (const name of style ?? []) {
      const value = style?.getPropertyValue(name) ?? '';
      const fixed = withFixedHeight(value);
      if (fixed !== value) style?.setProperty(name, fixed, style.getPropertyPriority(name));
    }
    if ('cssRules' in rule) fixRules(rule.cssRules as CSSRuleList);
  }
};

export const fixHeights = (root: Document) => {
  for (const sheet of root.styleSheets) fixRules(sheet.cssRules);
};
