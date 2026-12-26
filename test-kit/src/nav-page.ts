import { expect, waitFor } from 'storybook/test';
import { ruleOf, tokenRgb } from './computed.ts';
import { nextFrame } from './wait.ts';

export type PagePart = { number: string; id: string; sections: readonly string[] };

export const addParts = (canvas: HTMLElement, parts: readonly PagePart[]): HTMLElement => {
  const main = document.createElement('main');
  for (const { number, id, sections } of parts) {
    const part = document.createElement('section');
    part.className = 'ui-part';
    part.dataset.part = number;
    part.id = id;
    part.style.minBlockSize = '150vh';
    const title = document.createElement('h2');
    title.textContent = `Part ${number}`;
    part.append(title);
    for (const sectionId of sections) {
      const section = document.createElement('section');
      section.dataset.section = '';
      section.id = sectionId;
      section.style.minBlockSize = '150vh';
      const heading = document.createElement('h3');
      heading.textContent = sectionId;
      section.append(heading);
      part.append(section);
    }
    main.append(part);
  }
  canvas.append(main);
  return main;
};

export const scrollTo = async (id: string) => {
  document.getElementById(id)?.scrollIntoView({ block: 'start', behavior: 'instant' });
  window.dispatchEvent(new Event('scroll'));
  await nextFrame();
};

export const scrollToShare = async (share: number) => {
  const room = document.documentElement.scrollHeight - window.innerHeight;
  window.scrollTo({ top: share * room, behavior: 'instant' });
  window.dispatchEvent(new Event('scroll'));
  await nextFrame();
};

export const leavePage = (main: HTMLElement) => {
  main.remove();
  window.scrollTo({ top: 0, behavior: 'instant' });
  window.history.replaceState(null, '', window.location.pathname + window.location.search);
};

export const currentHrefs = (root: HTMLElement) =>
  [...root.querySelectorAll('a[aria-current]')].map((a) => a.getAttribute('href'));

export const isCurrent = async (root: HTMLElement, href: string) =>
  expect(currentHrefs(root)).toEqual([href]);

export const leaveTheTarget = async () => {
  await scrollToShare(1);
  await scrollToShare(0);
  await waitFor(() => expect(window.location.hash).toBe(''));
};

export const currentLine = async (link: HTMLElement) => {
  const style = getComputedStyle(link);
  await expect(style.borderInlineStartWidth).toBe('1px');
  await expect(style.borderInlineStartStyle).toBe('solid');
  await expect(style.borderInlineStartColor).toBe(tokenRgb('--ui-color-strong'));
  await expect(style.paddingInlineStart).toBe('8px');
};

const textStart = (link: HTMLElement): number => {
  const text = document.createRange();
  text.selectNodeContents(link);
  return text.getBoundingClientRect().left;
};

export const currentInPlace = async (link: HTMLElement) => {
  link.removeAttribute('aria-current');
  const before = textStart(link);
  link.setAttribute('aria-current', 'location');
  await expect(textStart(link)).toBe(before);
  const style = getComputedStyle(link);
  await expect(style.borderInlineStartWidth).toBe('0px');
  await expect(style.paddingInlineStart).toBe('0px');
  await expect(style.color).toBe(tokenRgb('--ui-color-text'));
};

export const focusRing = async (link: HTMLElement) => {
  await expect(link).toHaveFocus();
  const style = getComputedStyle(link);
  await expect(style.outlineStyle).toBe('solid');
  await expect(style.outlineWidth).toBe('2px');
  await expect(style.outlineColor).toBe(tokenRgb('--ui-color-focus'));
};

export const hoverKeepsLine = async () => {
  const hover = ruleOf('.ui-link:hover');
  await expect(hover.textDecorationColor).toBe('var(--ui-color-strong)');
  await expect(hover.length).toBe(1);
};
