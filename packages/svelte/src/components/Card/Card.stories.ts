import { card } from '@odere-pro/ui-components-kit-core';
import { expect } from 'storybook/test';
import { printOn } from '@odere-pro/ui-components-kit-test-kit/colour.ts';
import { firstOf, tokenRgb } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { gapBetween, reflowsAt } from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import CardActions from '../../test/CardActions.svelte';
import Badge from '../Badge/Badge.svelte';
import Table from '../Table/Table.svelte';
import Card from './Card.svelte';

type Play = { canvasElement: HTMLElement };

const fixtures = card.fixtures;
const box = (root: HTMLElement) => firstOf<HTMLElement>(root, '.ui-card');
const part = (root: HTMLElement, name: string) =>
  firstOf<HTMLElement>(root, `.ui-card [data-part="${name}"]`);

const look = async (root: HTMLElement) => {
  const style = getComputedStyle(box(root));
  await expect(style.backgroundColor).toBe(tokenRgb('--ui-color-surface'));
  await expect(style.paddingTop).toBe('21px');
  await expect(style.paddingLeft).toBe('21px');
  await expect(style.borderTopWidth).toBe('0px');
  await expect(style.borderTopLeftRadius).toBe('13px');
  await expect(style.rowGap).toBe('13px');
  const title = getComputedStyle(part(root, 'title'));
  await expect(title.fontSize).toBe('16px');
  await expect(title.fontWeight).toBe('500');
  await expect(title.color).toBe(tokenRgb('--ui-color-text'));
  await expect(title.marginTop).toBe('0px');
};

export default { title: 'Compositions/Content/Card', id: 'components-card', component: Card };

export const Default = {
  args: fixtures.default,
  play: async ({ canvasElement: root }: Play) => {
    await look(root);
    await expect(box(root)).toHaveAccessibleName('Count only the open orders');
    const [label, title, text] = [
      firstOf(root, '.ui-kicker'),
      part(root, 'title'),
      part(root, 'text'),
    ];
    await expect(gapBetween(label, title)).toBe(8);
    await expect(gapBetween(title, text)).toBe(8);
    await expect(getComputedStyle(text).color).toBe(tokenRgb('--ui-color-muted'));
    await expect(getComputedStyle(text).fontSize).toBe('16px');
  },
};

export const TitleOnly = {
  args: fixtures.titleOnly,
  play: async ({ canvasElement: root }: Play) => {
    await look(root);
    await expect(box(root).getBoundingClientRect().height).toBe(21 + 26 + 21);
  },
};

export const Long = {
  args: fixtures.long,
  play: async ({ canvasElement: root }: Play) => {
    await reflowsAt(root, 320);
    await look(root);
  },
};

export const WithContentAndActions = {
  args: {
    ...fixtures.default,
    slots: {
      default: {
        component: Table,
        props: {
          head: ['File', 'Lines'],
          rows: [
            ['src/report.ts', '+4'],
            ['src/total.ts', '+1'],
          ],
          caption: 'The changed files',
          compact: true,
          captionHidden: true,
        },
      },
      actions: { component: CardActions, props: { labels: ['Open the run', 'Copy the link'] } },
    },
  },
  play: async ({ canvasElement: root }: Play) => {
    await look(root);
    const [header, content, actions] = [
      firstOf(root, '.ui-card > header'),
      firstOf(root, '.ui-table'),
      part(root, 'actions'),
    ];
    await expect(gapBetween(header, content)).toBe(13);
    await expect(gapBetween(content, actions)).toBe(13);
    await expect(getComputedStyle(actions).columnGap).toBe('8px');
    await expect(actions.querySelectorAll('button')).toHaveLength(2);
    await expect(root.querySelector('[data-seal]')).toBeNull();
  },
};

export const WithBadge = {
  args: {
    ...fixtures.default,
    slots: { default: { component: Badge, props: { label: 'Waiting for input', tone: 'warn' } } },
  },
  play: async ({ canvasElement: root }: Play) => {
    const badge = firstOf(root, '.ui-badge').getBoundingClientRect();
    await expect(badge.left).toBe(part(root, 'title').getBoundingClientRect().left);
    await expect(badge.width).toBeLessThan(200);
  },
};

export const LongWord = {
  args: {
    title: 'Internationalisationconfigurationreferenceofeachstoreinthenorth',
    text: 'a-branch-with-a-long-name-for-the-weekly-report-of-each-store',
  },
  play: async ({ canvasElement: root }: Play) => reflowsAt(root, 320),
};

export const Print = {
  args: WithContentAndActions.args,
  play: async ({ canvasElement: root }: Play) => {
    printOn(root);
    const style = getComputedStyle(box(root));
    await expect(style.borderTopWidth).toBe('1px');
    await expect(style.paddingLeft).toBe('20px');
    await expect(part(root, 'actions')).not.toBeVisible();
  },
};
