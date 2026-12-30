export const settings = {
  print: { media: 'print' },
  'forced-colors': { forcedColors: 'active' },
  'reduced-motion': { reducedMotion: 'reduce' },
};

export const openLayers = (page) =>
  page.evaluate(() => {
    for (const selector of ['.ui-menu', '.ui-popover', '.ui-tooltip'])
      document.querySelector(`${selector} > [popover]`).showPopover();
    document.querySelector('.ui-multi-select [popover]').showPopover();
    document.querySelector('.ui-autocomplete input').click();
    for (const place of [':not(.ui-figure)', '.ui-figure'])
      document.querySelector(`${place} > .ui-dialog`).showModal();
  });

export const markPart = (page) =>
  page
    .locator('.ui-part-nav a')
    .first()
    .evaluate((link) => {
      link.setAttribute('aria-current', 'location');
    });

export const markMore = (page) =>
  page
    .locator('.ui-tabs > [data-part="row"]')
    .first()
    .evaluate((row) => {
      row.setAttribute('data-ui-more', 'left right');
    });

export const markRail = (page) =>
  page.evaluate(() => {
    const count = document.querySelector('.ui-app-nav a > [data-part="count"]');
    const nav = count.closest('.ui-app-nav').cloneNode(true);
    const current = nav.querySelector('a[aria-current="page"]');
    if (!current.querySelector('[data-part="count"]')) current.append(count.cloneNode(true));
    const side = document.querySelector('.ui-frame > [data-slot="left"]');
    side.append(nav);
    side.parentElement.setAttribute('data-ui-left-rail', '');
    document.documentElement.setAttribute('data-left-collapsed', '');
    document.querySelector('.ui-frame[data-ui-right-overlay]').style.inlineSize = '1000px';
  });

export const markDarkMode = (page) =>
  page
    .locator('.ui-mode-switch > button')
    .first()
    .evaluate((button) => {
      button.setAttribute('aria-pressed', 'true');
    });

export const markOpen = (page) =>
  page
    .locator('.ui-multi-select button[data-part="control"]')
    .first()
    .evaluate((button) => {
      button.setAttribute('aria-expanded', 'true');
    });

export const problemsOf = (page, rows) => page.evaluate((list) => window.mediaProblems(list), rows);

export const uncovered = (page, rows) =>
  page.evaluate(
    (list) =>
      window
        .mediaRules()
        .filter((key) => !key.includes('::-webkit-progress'))
        .filter((key) => !window.without(key, () => window.hasMediaProblem(list, key))),
    rows,
  );

export const pseudoRules = (page) =>
  page.evaluate(() => window.mediaRules().filter((key) => key.includes('::-webkit-progress')));

export const setRule = (page, key, on) =>
  page.evaluate(([name, value]) => window.setRule(name, value), [key, on]);

export async function pixelOf(page, sample) {
  const at = { empty: 1, full: 2 }[sample];
  const image = await page
    .locator('[data-sample="ProgressBar"]')
    .nth(at)
    .locator('progress')
    .screenshot();
  return page.evaluate(async (data) => {
    const bytes = Uint8Array.from(atob(data), (letter) => letter.charCodeAt(0));
    const bitmap = await createImageBitmap(new Blob([bytes], { type: 'image/png' }));
    const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
    const context = canvas.getContext('2d');
    context.drawImage(bitmap, 0, 0);
    const [red, green, blue] = context.getImageData(
      bitmap.width >> 1,
      bitmap.height >> 1,
      1,
      1,
    ).data;
    return [red, green, blue];
  }, image.toString('base64'));
}

export const addMediaTools = (page) =>
  page.evaluate(() => {
    const MEDIA = /print|forced-colors: active|prefers-reduced-motion/;
    const STAR = '*, ::before, ::after';
    const rules = new Map();
    const collect = (list, media) => {
      for (const rule of list) {
        if (rule instanceof CSSMediaRule) collect(rule.cssRules, rule.conditionText);
        else if (rule instanceof CSSStyleRule) {
          if (!MEDIA.test(media) || media === 'not print') continue;
          const key = `@media ${media} | ${rule.selectorText}`;
          rules.set(key, [...(rules.get(key) ?? []), { rule, media, text: rule.selectorText }]);
        } else if (rule.cssRules) collect(rule.cssRules, media);
      }
    };
    for (const sheet of document.styleSheets) collect(sheet.cssRules, '');
    const applies = (key) => window.matchMedia(rules.get(key)[0].media).matches;
    window.mediaRules = () => [...rules.keys()].filter(applies);
    window.setRule = (key, on) => {
      for (const { rule, text } of rules.get(key)) rule.selectorText = on ? text : '.no-element';
    };
    window.without = (key, run) => {
      window.setRule(key, false);
      try {
        return run();
      } finally {
        window.setRule(key, true);
      }
    };
    const colours = new Map();
    const systemColour = (name) => {
      if (!colours.has(name)) colours.set(name, readSystemColour(name));
      return colours.get(name);
    };
    const readSystemColour = (name) => {
      const probe = document.createElement('i');
      probe.style.cssText = `forced-color-adjust: none; color: ${name}`;
      document.body.append(probe);
      const { color } = getComputedStyle(probe);
      probe.remove();
      return color;
    };
    const check = ([selector, property, wanted, state]) => {
      const value = wanted.replace(
        /\b(?:Canvas|Highlight|GrayText|LinkText|ButtonText)\w*/g,
        systemColour,
      );
      const [element, pseudo] = selector.split('::');
      const elements = [...document.querySelectorAll(element)];
      const found = elements.map((element) => {
        if (state === 'focus') element.focus();
        for (const move of element.getAnimations({ subtree: true }))
          if (move instanceof CSSTransition) move.finish();
        return getComputedStyle(element, pseudo && `::${pseudo}`)
          .getPropertyValue(property)
          .trim();
      });
      if (found.length === 0) return [`${selector}: no element`];
      const wrong = found.find((actual) => actual !== value);
      return wrong === undefined ? [] : [`${selector}: ${property} is ${wrong}, not ${value}`];
    };
    const withoutStars = (run) => {
      const stars = [...rules.keys()].filter((key) => key.endsWith(`| ${STAR}`));
      const states = stars.map((key) => rules.get(key)[0].rule.selectorText);
      stars.forEach((key) => window.setRule(key, false));
      try {
        return run();
      } finally {
        stars.forEach((key, i) => window.setRule(key, states[i] === STAR));
      }
    };
    const splitRows = (list) => [
      list.filter((row) => row[3] !== 'bare'),
      list.filter((row) => row[3] === 'bare'),
    ];
    window.mediaProblems = (list) => {
      const [plain, bare] = splitRows(list);
      const problems = plain.flatMap(check);
      return bare.length === 0
        ? problems
        : [...problems, ...withoutStars(() => bare.flatMap(check))];
    };
    const isNear = (key, [selector]) =>
      (selector.match(/\.ui-[\w-]+/g) ?? []).some((name) => key.includes(name));
    window.hasMediaProblem = (list, key) => {
      const near = list.filter((row) => isNear(key, row));
      const [plain, bare] = splitRows([...near, ...list.filter((row) => !near.includes(row))]);
      const fails = (row) => check(row).length > 0;
      return plain.some(fails) || (bare.length > 0 && withoutStars(() => bare.some(fails)));
    };
  });
