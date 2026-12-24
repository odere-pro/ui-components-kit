import { expect, userEvent, waitFor, within } from 'storybook/test';
import Handbook from './example/Handbook.astro';

type Play = { canvasElement: HTMLElement };

const start = async (canvasElement: HTMLElement) => {
  await customElements.whenDefined('handbook-side');
  await waitFor(() =>
    expect(canvasElement.querySelector('.ui-popover > button[hidden]')).toBeNull(),
  );
  return within(canvasElement);
};

export default {
  title: 'Guide/11 Reading progress/Example',
  component: Handbook,
  tags: ['!dev', 'visual-none'],
  parameters: { layout: 'fullscreen' },
};

export const OnAWideScreen = {
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '1280px';
    const page = await start(canvasElement);
    const parts = within(page.getByRole('navigation', { name: 'Parts' }));
    await expect(parts.getAllByRole('link')).toHaveLength(2);
    await expect(page.getByRole('progressbar', { name: 'Read so far' })).toBeVisible();
    await expect(page.queryByRole('button', { name: 'Parts' })).toBeNull();
    await expect(page.getByRole('navigation', { name: 'Sections of The place' })).toBeVisible();
  },
};

export const OnAPhone = {
  play: async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = '390px';
    const page = await start(canvasElement);
    await expect(page.queryByRole('progressbar')).toBeNull();
    await expect(page.getAllByText('Part 1 of 2').some((text) => text.checkVisibility())).toBe(
      true,
    );
    await userEvent.click(page.getByRole('button', { name: 'Parts' }));
    const list = within(page.getByRole('dialog', { name: 'Parts' }));
    const link = list.getByRole('link', { name: 'The team' });
    link.addEventListener('click', (event) => event.preventDefault());
    await userEvent.click(link);
    await waitFor(() => expect(page.queryByRole('dialog')).toBeNull());
  },
};
