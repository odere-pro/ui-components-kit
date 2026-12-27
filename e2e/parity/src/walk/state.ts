import type { Page } from 'playwright';

export type State = readonly string[];

const LOOPS = 2;
const MOST_LOOPS = 5;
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

export const startScripts = (): void => {
  document.dispatchEvent(new Event('astro:page-load'));
};

const settle = async (): Promise<void> => {
  const nextFrame = Reflect.get(window, 'realFrame') as typeof requestAnimationFrame;
  for (let round = 0; round < 2; round += 1) {
    await new Promise((done) => nextFrame(done));
    for (const animation of document.getAnimations())
      if (Number.isFinite(animation.effect?.getComputedTiming().endTime)) animation.finish();
  }
  const places = () =>
    [document.scrollingElement, ...document.querySelectorAll('#storybook-root *')]
      .map((element) => element?.scrollTop ?? 0)
      .join();
  for (let before = '', same = 0; same < 3; before = places()) {
    await new Promise((done) => nextFrame(done));
    same = places() === before ? same + 1 : 0;
  }
};

const read = (): string[] => {
  const SKIPPED = 'script, style, link, meta, template, noscript, title';
  const MET = /^(aria-.+|role|hidden|tabindex)$/;
  const LINKS = /^aria-(controls|labelledby|describedby|activedescendant|owns|details)$/;
  const all = [...document.querySelectorAll('#storybook-root *')].filter(
    (element) => !element.matches(SKIPPED) && element.parentElement?.closest('svg') == null,
  );
  const places = new Map(all.map((element, place) => [element.id, place]));
  const placeOf = (id: string) => `#${places.get(id) ?? 'nothing'}`;
  const words = (text: string) =>
    text
      .replace(/\s+/g, ' ')
      .replace(/ui-components-kit-(astro|svelte|react)/g, 'ui-components-kit')
      .trim();
  const lines = all.map((element, place) => {
    const attributes = [...element.attributes]
      .filter(({ name }) => MET.test(name))
      .map(({ name, value }) =>
        LINKS.test(name)
          ? `${name}=${value.split(/\s+/).map(placeOf).join(' ')}`
          : `${name}=${words(value)}`,
      )
      .sort();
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
      `${place} ${element.tagName.toLowerCase()}`,
      ...attributes,
      ...state,
      layer,
      isShown ? `"${text}"` : '',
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

const PLACES = /(?: -?\d+,-?\d+,\d+,\d+)?(?: scrolled=\d+)?$/;
const placesOut = (line: string): string =>
  line.replace(PLACES, '').replace(' aria-current=location', '');

export const changesOf = (states: readonly State[]): State[] =>
  states.map((state, at) => {
    const before = (states[at - 1] ?? []).map(placesOut);
    const lines = state.map(placesOut);
    return at === 0 ? lines.slice(0, 1) : lines.filter((line, index) => line !== before[index]);
  });

export const stateOf = async (page: Page): Promise<State> => {
  let before = '';
  for (let loop = 1; loop <= MOST_LOOPS; loop += 1) {
    await page.clock.runFor(PASSED);
    await page.evaluate(settle);
    const state = await page.evaluate(read);
    if (loop >= LOOPS && state.join('\n') === before) return state;
    before = state.join('\n');
  }
  return before.split('\n');
};
