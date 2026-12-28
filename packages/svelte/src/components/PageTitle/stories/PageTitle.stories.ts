import { pageTitle } from '@odere-pro/ui-components-kit-core';
import { expect } from 'storybook/test';
import PageTitle from '../PageTitle.svelte';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { printOn } from '@odere-pro/ui-components-kit-test-kit/colour.ts';
import { gapBetween, reflowsAt } from '@odere-pro/ui-components-kit-test-kit/layout.ts';

type Play = { canvasElement: HTMLElement };

const fixtures = pageTitle.fixtures;

const partsOf = (canvas: HTMLElement) => ({
  root: firstOf<HTMLElement>(canvas, '.ui-page-title'),
  mesh: firstOf<HTMLElement>(canvas, "[data-part='mesh']"),
  title: firstOf<HTMLElement>(canvas, 'h1'),
});

const look = async ({ canvasElement }: Play) => {
  canvasElement.style.inlineSize = '1108px';
  const { root, mesh, title } = partsOf(canvasElement);
  const style = getComputedStyle(title);
  await expect(style.fontSize).toBe('110px');
  await expect(style.lineHeight).toBe('110px');
  await expect(style.fontWeight).toBe('300');
  await expect(style.color).toBe(tokenRgb('--ui-color-text'));
  await expect(style.marginTop).toBe('0px');
  await expect(getComputedStyle(root).padding).toBe('89px 55px');
  const [box, field] = [root, mesh].map((element) => element.getBoundingClientRect());
  await expect(field).toEqual(box);
  await expect(getComputedStyle(mesh).backgroundColor).toBe(tokenRgb('--ui-color-side'));
  await expect(getComputedStyle(mesh).pointerEvents).toBe('none');
};

const lead = async (canvas: HTMLElement) => {
  const text = firstOf<HTMLElement>(canvas, '.ui-lead');
  await expect(gapBetween(partsOf(canvas).title, text)).toBe(13);
  await expect(getComputedStyle(text).color).toBe(tokenRgb('--ui-color-muted'));
};

export default {
  title: 'Compositions/Content/PageTitle',
  id: 'components-pagetitle',
  component: PageTitle,
};

export const Default = {
  args: fixtures.default,
  play: async (play: Play) => {
    await look(play);
    await lead(play.canvasElement);
  },
};

export const NoLead = { args: fixtures.noLead, play: look };

export const Long = {
  args: fixtures.long,
  play: async (play: Play) => {
    await look(play);
    await lead(play.canvasElement);
    await expect(partsOf(play.canvasElement).title.getBoundingClientRect().height).toBeGreaterThan(
      110,
    );
  },
};

export const TallMesh = {
  args: fixtures.tallMesh,
  play: async ({ canvasElement }: Play) => {
    const { root, mesh } = partsOf(canvasElement);
    const [box, field] = [root, mesh].map((element) => element.getBoundingClientRect());
    await expect(field?.top).toBe(box?.top);
    await expect(field?.height).toBeCloseTo(Math.max(window.innerHeight, box?.height ?? 0), 0);
    await expect(getComputedStyle(firstOf(root, '.ui-lead')).color).toBe(
      tokenRgb('--ui-color-text'),
    );
    root.style.minBlockSize = '200vh';
    await expect(mesh.getBoundingClientRect().height).toBe(root.getBoundingClientRect().height);
    root.style.removeProperty('min-block-size');
    printOn(canvasElement);
    await expect(getComputedStyle(mesh).display).toBe('none');
    delete canvasElement.dataset.mode;
  },
};

export const Word = {
  tags: ['visual-none'],
  args: { title: 'Internationalisationconfigurationreference' },
  play: async ({ canvasElement }: Play) => {
    await reflowsAt(canvasElement, 320);
  },
};

export const Print = {
  tags: ['visual-one-mode'],
  args: fixtures.default,
  play: async ({ canvasElement }: Play) => {
    printOn(canvasElement);
    const { mesh, title } = partsOf(canvasElement);
    await expect(getComputedStyle(mesh).display).toBe('none');
    await expect(getComputedStyle(title).color).toBe('rgb(13, 13, 13)');
    const { paddingTop, paddingLeft, paddingRight } = getComputedStyle(title.parentElement!);
    await expect([paddingTop, paddingLeft, paddingRight]).toEqual(['0px', '0px', '0px']);
  },
};
