import { expect, userEvent, waitFor } from 'storybook/test';
import { firstOf, rgbOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { contrastOn } from '@odere-pro/ui-components-kit-test-kit/colour.ts';
import { stopComponentScripts } from '../../test/component-scripts.ts';
import { bindKit } from './bind.ts';
import KitExample from './example/KitExample.svelte';
import { wordsOf } from './words.ts';

type Play = { canvasElement: HTMLElement };

const testOnly = ['!dev', 'visual-none'];
const all = (root: Element, selector: string) => [...root.querySelectorAll<HTMLElement>(selector)];

const scrolls = (): boolean =>
  document.documentElement.scrollWidth > document.documentElement.clientWidth;

const bound = (canvas: HTMLElement, isAllowed = true): string[] => {
  stopComponentScripts();
  const written: string[] = [];
  const writeText = (text: string): Promise<void> => {
    if (!isAllowed) return Promise.reject(new Error('not allowed'));
    written.push(text);
    return Promise.resolve();
  };
  bindKit(canvas, { writer: { writeText }, resetMs: 60_000 });
  return written;
};

const swatch = (canvas: HTMLElement, colour: string) =>
  firstOf<HTMLElement>(canvas, `[data-kit-swatch="${colour}"]`);

const leaveAtTheTop = async () => {
  window.scrollTo({ top: 0, behavior: 'instant' });
  await waitFor(() => expect(document.querySelector('.ui-toc [aria-current]')).toBeNull());
};

const codesFit = async (canvas: HTMLElement) => {
  for (const root of all(canvas, '[data-kit-swatch]')) {
    const ground = firstOf<HTMLElement>(root, '[data-kit-code]');
    const code = firstOf<HTMLElement>(ground, '[data-ui-copy-label]').textContent ?? '';
    const painted = getComputedStyle(firstOf(ground, 'button')).backgroundColor;
    await expect(code).not.toBe('');
    await expect(code.startsWith('#') ? rgbOf(code) : code).toBe(painted);
  }
};

export default {
  title: 'Guide/00 Kit',
  component: KitExample,
  parameters: { layout: 'fullscreen' },
};

export const Page = {
  play: async ({ canvasElement }: Play) => {
    await expect(scrolls()).toBe(false);
    const terms = all(canvasElement, '.kit-words dt').map((term) => term.textContent);
    await expect(terms).toEqual([...terms].sort((a, b) => (a ?? '').localeCompare(b ?? '')));
    await expect(firstOf(canvasElement, '.kit-words')).toHaveTextContent(
      wordsOf(['seal'])[0]?.meaning ?? 'no word',
    );
    const links = all(canvasElement, '.kit-page-outline a').map((link) =>
      link.getAttribute('href'),
    );
    await expect(links).toHaveLength(6);
    for (const link of links) await expect(canvasElement.querySelector(link ?? '')).not.toBeNull();
  },
};

const at = (width: number) => ({
  tags: testOnly,
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = `${String(width)}px`;
    await expect(firstOf(canvasElement, '.kit-page-jump')).toBeVisible();
    await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(canvasElement.clientWidth);
    for (const text of all(canvasElement, '.kit-swatch button, .kit-contrast p, .kit-words dd'))
      await expect(text.scrollWidth).toBeLessThanOrEqual(Math.max(text.clientWidth, 1));
  },
});

export const Phone = at(320);
export const Tablet = at(834);

export const SwatchShowsItsColour = {
  tags: testOnly,
  play: async ({ canvasElement }: Play) => {
    bound(canvasElement);
    await expect(all(canvasElement, '[data-kit-swatch]')).toHaveLength(6);
    await codesFit(canvasElement);
    const label = () => firstOf(swatch(canvasElement, 'seal'), '[data-ui-copy-label]').textContent;
    const before = label();
    const { mode } = document.documentElement.dataset;
    document.documentElement.dataset.mode = mode === 'light' ? 'dark' : 'light';
    await waitFor(() => expect(label()).not.toBe(before));
    await codesFit(canvasElement);
    if (mode !== undefined) document.documentElement.dataset.mode = mode;
    await waitFor(() => expect(label()).toBe(before));
  },
};

export const SwatchCopies = {
  tags: testOnly,
  play: async ({ canvasElement }: Play) => {
    await document.fonts.ready;
    const written = bound(canvasElement);
    const seal = swatch(canvasElement, 'seal');
    const [code, variable] = all(seal, 'button');
    if (code === undefined || variable === undefined) throw new Error('2 buttons are not there');
    const value = firstOf(code, '[data-ui-copy-label]').textContent ?? '';
    await expect(code).toHaveAccessibleName(`Seal ${value} Copy the code`);
    await expect(variable).toHaveAccessibleName('Copy the CSS variable var(--ui-color-seal)');
    await userEvent.click(code);
    await waitFor(() => expect(written).toEqual([value]));
    await expect(code).toHaveTextContent('Copied');
    await waitFor(() => expect(firstOf(seal, '[aria-live]')).toHaveTextContent('Copied'));
    variable.focus();
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(written).toEqual([value, 'var(--ui-color-seal)']));
    const small = firstOf<HTMLElement>(swatch(canvasElement, 'page'), 'button');
    await userEvent.click(small);
    await waitFor(() => expect(written).toHaveLength(3));
    await leaveAtTheTop();
  },
};

export const SwatchSaysThatItCannotCopy = {
  tags: testOnly,
  play: async ({ canvasElement }: Play) => {
    await document.fonts.ready;
    bound(canvasElement, false);
    const code = firstOf<HTMLElement>(swatch(canvasElement, 'seal'), 'button');
    await userEvent.click(code);
    await waitFor(() => expect(code.textContent).toContain('Error'));
    await leaveAtTheTop();
  },
};

export const ContrastShowsTheRatio = {
  tags: testOnly,
  play: async ({ canvasElement }: Play) => {
    bound(canvasElement);
    const row = (text: string, ground: string) =>
      firstOf<HTMLElement>(canvasElement, `[data-kit-contrast="${text}"][data-ground="${ground}"]`);
    const label = firstOf(row('on-seal', 'seal'), '.kit-contrast-sample span');
    const ratio = contrastOn(getComputedStyle(label).color, tokenRgb('--ui-color-seal'));
    const shown = firstOf(row('on-seal', 'seal'), '[data-kit-ratio]').textContent ?? '';
    await expect(Number.parseFloat(shown)).toBeCloseTo(ratio, 1);
    await expect(row('on-seal', 'seal')).toHaveTextContent('Needs 4.5:1');
    await expect(row('line', 'page')).toHaveTextContent('Needs 3:1');
    for (const [text, ground, result] of [
      ['text', 'page', 'pass'],
      ['on-seal', 'seal', 'pass'],
      ['line', 'page', 'fail'],
    ] as const) {
      const visible = all(row(text, ground), '[data-kit-result]').filter((each) => !each.hidden);
      await expect(visible.map(({ dataset }) => dataset.kitResult)).toEqual([result]);
    }
  },
};

export const NameStaysOnOneLine = {
  tags: testOnly,
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '1440px';
    bound(canvasElement);
    const labels = all(canvasElement, '.kit-swatch .kit-copy [data-ui-copy-label]');
    await expect(labels).toHaveLength(4);
    for (const label of labels) {
      await expect(label.getBoundingClientRect().height).toBeLessThan(26);
      const button = label.closest('button')?.getBoundingClientRect();
      const cell = label.closest('.kit-swatch')?.getBoundingClientRect();
      await expect(button?.right).toBeLessThanOrEqual((cell?.right ?? 0) + 0.5);
    }
  },
};

export const RuleHasTheSpaceOfAHeading = {
  tags: testOnly,
  play: async ({ canvasElement }: Play) => {
    const title = firstOf(canvasElement, '.kit-rule > h3').getBoundingClientRect();
    const text = firstOf(canvasElement, '.kit-rule > p').getBoundingClientRect();
    await expect(text.top - title.bottom).toBeCloseTo(21, 0);
  },
};

export const RuleKeepsTheLookOfItsParts = {
  tags: testOnly,
  play: async ({ canvasElement }: Play) => {
    const colours = (selector: string) => getComputedStyle(firstOf(canvasElement, selector)).color;
    const mark = colours('[data-kind="use"] > figcaption svg');
    await expect(mark).toBe(tokenRgb('--ui-color-agent-done'));
    await expect(colours('[data-kind="use"] .ui-button svg')).toBe(colours('.kit-copy svg'));
    await expect(colours('[data-kind="use"] .ui-button svg')).not.toBe(mark);
  },
};
