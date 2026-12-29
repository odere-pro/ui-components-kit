import type { Page } from 'playwright';
import { stateOf, type State } from './state.ts';

export type Step = { move: string; state: State };
export type Walk = (page: Page) => AsyncGenerator<Step>;

const STOPS = 25;
const CONTROLS =
  'a[href], button, input, select, textarea, summary, [role="option"], [role^="menuitem"], [tabindex="0"]';

const describe = (): { isEnd: boolean; keys: string[] } => {
  const active = document.activeElement;
  if (active === null || active === document.body) return { isEnd: true, keys: [] };
  const seen = (Reflect.get(window, 'walked') as WeakSet<Element> | undefined) ?? new WeakSet();
  Reflect.set(window, 'walked', seen);
  const isSeen = seen.has(active);
  seen.add(active);
  if (isSeen) return { isEnd: true, keys: [] };
  if (active.matches('[type="checkbox"], [type="radio"]'))
    return { isEnd: false, keys: ['Space', 'ArrowDown'] };
  if (active.matches('[type="range"]'))
    return { isEnd: false, keys: ['ArrowRight', 'PageUp', 'Home'] };
  if (active.matches('textarea, [type="text"], [type="search"], input:not([type])')) {
    const text = active as HTMLInputElement;
    text.setSelectionRange(text.value.length, text.value.length);
  }
  if (active.matches('input, textarea, select'))
    return { isEnd: false, keys: ['a', 'ArrowDown', 'Enter', 'Escape'] };
  return { isEnd: false, keys: ['Enter', 'ArrowDown', 'Escape'] };
};

const pointOf = ({ selector, index }: { selector: string; index: number }) => {
  const shown = [...document.querySelectorAll<HTMLElement>(selector)].filter((element) =>
    element.checkVisibility({ visibilityProperty: true, opacityProperty: true }),
  );
  const control = shown[index];
  if (control === undefined) return undefined;
  control.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  const { x, y, width, height } = control.getBoundingClientRect();
  return {
    x: x + width / 2,
    y: y + height / 2,
    isNative: control.matches('select, [type="file"]'),
  };
};

const markShown = (selector: string): void => {
  const isShown = (element: Element) =>
    element.checkVisibility({ visibilityProperty: true, opacityProperty: true });
  Reflect.set(window, 'shown', new Set([...document.querySelectorAll(selector)].filter(isShown)));
};

const newPoint = (selector: string) => {
  const shown = Reflect.get(window, 'shown') as ReadonlySet<Element>;
  const opened = [...document.querySelectorAll(selector)].find(
    (element) =>
      !shown.has(element) &&
      element.checkVisibility({ visibilityProperty: true, opacityProperty: true }),
  );
  if (opened === undefined || opened.matches('[type="file"]')) return undefined;
  opened.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  const { x, y, width, height } = opened.getBoundingClientRect();
  return { x: x + width / 2, y: y + height / 2 };
};

const INSIDE = ['Enter', 'Tab', 'Enter', 'Escape'];

const startAtTheTop = (): void => {
  const { body } = document;
  body.tabIndex = -1;
  body.focus({ preventScroll: true });
  body.blur();
  body.removeAttribute('tabindex');
};

export const withKeys: Walk = async function* (page) {
  yield { move: 'the start', state: await stateOf(page) };
  await page.evaluate(startAtTheTop);
  for (let stop = 1; stop <= STOPS; stop += 1) {
    await page.keyboard.press('Tab');
    yield { move: `Tab ${stop}`, state: await stateOf(page) };
    const { isEnd, keys } = await page.evaluate(describe);
    if (isEnd) return;
    await page.evaluate(markShown, CONTROLS);
    let isOpener = false;
    for (const key of keys) {
      await page.keyboard.press(key);
      yield { move: `Tab ${stop}, ${key}`, state: await stateOf(page) };
      if (key === 'Enter') isOpener = (await page.evaluate(newPoint, CONTROLS)) !== undefined;
    }
    for (const key of isOpener ? INSIDE : []) {
      await page.keyboard.press(key);
      yield { move: `Tab ${stop}, inside, ${key}`, state: await stateOf(page) };
    }
  }
};

export const withPointer: Walk = async function* (page) {
  yield { move: 'the start', state: await stateOf(page) };
  for (let index = 0; index < STOPS; index += 1) {
    const point = await page.evaluate(pointOf, { selector: CONTROLS, index });
    if (point === undefined) return;
    await page.mouse.move(point.x, point.y);
    yield { move: `the pointer on control ${index + 1}`, state: await stateOf(page) };
    if (point.isNative) continue;
    await page.evaluate(markShown, CONTROLS);
    await page.mouse.down();
    await page.mouse.up();
    yield { move: `a click on control ${index + 1}`, state: await stateOf(page) };
    const inside = await page.evaluate(newPoint, CONTROLS);
    if (inside !== undefined) {
      await stateOf(page);
      await page.mouse.click(inside.x, inside.y);
      yield { move: `a click inside control ${index + 1}`, state: await stateOf(page) };
    }
    await page.keyboard.press('Escape');
    yield { move: `Escape after control ${index + 1}`, state: await stateOf(page) };
  }
};
