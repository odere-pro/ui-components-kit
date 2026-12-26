import type { Page } from 'playwright';

export type State = readonly string[];

const LOOPS = 2;
const PASSED = 500;

export const keepFrames = (): void => {
  Reflect.set(window, 'realFrame', window.requestAnimationFrame.bind(window));
};

export const stayOnThePage = (): void => {
  window.addEventListener('click', (event) => {
    const link = (event.target as Element | null)?.closest?.('a[href]');
    if (link && !link.getAttribute('href')?.startsWith('#')) event.preventDefault();
  });
  window.addEventListener('submit', (event) => {
    event.preventDefault();
  });
};

const settle = async (): Promise<void> => {
  const nextFrame = Reflect.get(window, 'realFrame') as typeof requestAnimationFrame;
  for (let round = 0; round < 2; round += 1) {
    await new Promise((done) => nextFrame(done));
    for (const animation of document.getAnimations())
      if (Number.isFinite(animation.effect?.getComputedTiming().endTime)) animation.finish();
  }
  await new Promise((done) => nextFrame(done));
};

const read = (): string[] => {
  const SKIPPED = 'script, style, link, meta, template, noscript, title';
  const OWN = /^(data-(astro|svelte|v-)|on|style$|id$|for$|name$|class$|src$|srcset$|href$)/;
  const LINKS =
    /^(aria-(controls|labelledby|describedby|activedescendant|owns|details|errormessage)|popovertarget|commandfor|form|list)$/;
  const all = [...document.querySelectorAll('#storybook-root *')].filter(
    (element) => !element.matches(SKIPPED) && element.parentElement?.closest('svg') == null,
  );
  const places = new Map(all.map((element, place) => [element.id, place]));
  const placeOf = (id: string) => `#${places.get(id) ?? 'nothing'}`;
  const words = (text: string) => text.replace(/\s+/g, ' ').trim();
  const lines = all.map((element, place) => {
    const attributes = [...element.attributes]
      .filter(({ name }) => !OWN.test(name))
      .map(({ name, value }) =>
        LINKS.test(name)
          ? `${name}=${value.split(/\s+/).map(placeOf).join(' ')}`
          : `${name}=${words(value)}`,
      )
      .sort();
    const classes = [...element.classList].filter((name) => !/^(astro|svelte)-/.test(name)).sort();
    const { value, checked, indeterminate, disabled } = element as HTMLInputElement;
    const isControl = element.matches('input, select, textarea');
    const state = isControl
      ? [`value=${value}`, `checked=${checked}`, `mixed=${indeterminate}`, `off=${disabled}`]
      : [];
    const text = words(
      [...element.childNodes].map((node) => (node.nodeType === 3 ? node.nodeValue : '')).join(''),
    );
    const { x, y, width, height } = element.getBoundingClientRect();
    const isShown = element.checkVisibility({ visibilityProperty: true, opacityProperty: true });
    const box = isShown ? [x, y, width, height].map(Math.round).join(',') : 'hidden';
    const layer = element.matches(':popover-open, dialog[open]') ? 'open' : '';
    return [
      `${place} ${element.tagName.toLowerCase()}.${classes.join('.')}`,
      ...attributes,
      ...state,
      layer,
      `"${text}"`,
      box,
      element.scrollTop > 0 ? `scrolled=${Math.round(element.scrollTop)}` : '',
    ]
      .filter(Boolean)
      .join(' ');
  });
  const active = document.activeElement;
  const at = active === null ? -1 : all.indexOf(active);
  const ring = active?.matches(':focus-visible') === true ? ' with a ring' : '';
  return [
    `focus on ${at === -1 ? 'nothing' : `${at} ${active?.tagName.toLowerCase()}${ring}`}`,
    `page scrolled=${Math.round(window.scrollY)}`,
    ...lines,
  ];
};

export const stateOf = async (page: Page): Promise<State> => {
  for (let loop = 0; loop < LOOPS; loop += 1) {
    await page.clock.runFor(PASSED);
    await page.evaluate(settle);
  }
  return page.evaluate(read);
};
