const rulesIn = (list: CSSRuleList, media: string): CSSStyleRule[] =>
  [...list].flatMap((rule) => {
    if (rule instanceof CSSMediaRule)
      return rule.conditionText.includes(media) ? rulesIn(rule.cssRules, '') : [];
    if (rule instanceof CSSStyleRule) return media === '' ? [rule] : [];
    return 'cssRules' in rule ? rulesIn((rule as CSSGroupingRule).cssRules, media) : [];
  });

export const mediaRuleOf = (media: string, selector: string): CSSStyleDeclaration => {
  for (const sheet of [...document.styleSheets])
    for (const rule of rulesIn(sheet.cssRules, media))
      if (rule.selectorText.split(/,\s*/).includes(selector)) return rule.style;
  throw new Error(`no rule for ${selector} in @media (${media})`);
};

export const playSeconds = (element: Element): number =>
  element
    .getAnimations()
    .map((animation) => {
      const timing = animation.effect?.getComputedTiming();
      return Number(timing?.endTime ?? Number.POSITIVE_INFINITY) / 1000;
    })
    .reduce((total, seconds) => Math.max(total, seconds), 0);
