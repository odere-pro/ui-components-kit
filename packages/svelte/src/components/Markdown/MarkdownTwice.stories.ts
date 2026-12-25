import { expect, userEvent, waitFor, within } from 'storybook/test';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { gapBetween } from '@odere-pro/ui-components-kit-test-kit/layout.ts';
import { focusRing } from '@odere-pro/ui-components-kit-test-kit/nav-page.ts';
import MarkdownTwice from '../../test/MarkdownTwice.svelte';

type Play = { canvasElement: HTMLElement };

const leave = () => () => {
  window.history.replaceState(null, '', window.location.pathname + window.location.search);
};

export default {
  title: 'Compositions/Markdown/Markdown/Two texts',
  id: 'components-markdown-two-texts',
  component: MarkdownTwice,
  beforeEach: leave,
};

export const Default = {
  play: async ({ canvasElement }: Play) => {
    const ids = [...canvasElement.querySelectorAll('[id]')].map(({ id }) => id);
    await expect(new Set(ids).size).toBe(ids.length);
    for (const text of canvasElement.querySelectorAll('article')) {
      const links = [...text.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')];
      await expect(links).toHaveLength(4);
      for (const link of links)
        await expect(text.contains(document.getElementById(link.hash.slice(1))), link.hash).toBe(
          true,
        );
    }
    const second = firstOf<HTMLElement>(canvasElement, 'article + article');
    await expect(gapBetween(firstOf(canvasElement, 'article'), second)).toBe(89);
    await expect(getComputedStyle(second).borderTopWidth).toBe('0px');
    await userEvent.click(within(second).getByRole('link', { name: 'the steps' }));
    await waitFor(() => expect(firstOf(second, '.ui-section')).toHaveFocus());
    await userEvent.click(within(second).getByRole('link', { name: 'Footnote 1' }));
    await waitFor(() => expect(firstOf(second, '[role="group"] li')).toHaveFocus());
    await focusRing(firstOf<HTMLElement>(second, '[role="group"] li'));
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    await waitFor(() =>
      expect(within(second).getByRole('link', { name: 'Footnote 1' })).toHaveFocus(),
    );
  },
};

export const WithAPart = {
  tags: ['visual-none'],
  args: { withParts: true },
  play: async ({ canvasElement }: Play) => {
    const second = firstOf<HTMLElement>(canvasElement, 'article + article');
    await expect(gapBetween(firstOf(canvasElement, 'article'), second)).toBe(89);
    await expect(getComputedStyle(second).borderTopWidth).toBe('1px');
    await expect(getComputedStyle(second).paddingTop).toBe('55px');
  },
};

const press = async (root: HTMLElement, name: string) => {
  within(root).getByRole('link', { name }).focus();
  await userEvent.keyboard('{Enter}');
};

export const RingAtTheTarget = {
  tags: ['visual-none'],
  args: { withParts: true },
  play: async ({ canvasElement }: Play) => {
    const text = firstOf<HTMLElement>(canvasElement, 'article');
    await press(text, 'the key');
    const key = firstOf<HTMLElement>(text, 'span[id="key"]');
    await waitFor(() => expect(key).toHaveFocus());
    await focusRing(key);
    await expect(key.getBoundingClientRect().height).toBeGreaterThan(10);
    await press(text, 'the steps');
    const section = firstOf<HTMLElement>(text, '.ui-section');
    await waitFor(() => expect(section).toHaveFocus());
    await expect(getComputedStyle(section).outlineStyle).toBe('none');
    await expect(getComputedStyle(firstOf(section, 'h2')).outlineWidth).toBe('2px');
    text.prepend(document.createElement('p'));
    text.focus();
    await expect(text).toHaveFocus();
    await expect(getComputedStyle(text).outlineStyle).toBe('none');
    await expect(getComputedStyle(firstOf(text, 'h1')).outlineWidth).toBe('2px');
  },
};
