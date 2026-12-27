import { appNavList, menuList } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent, within } from 'storybook/test';
import { settled } from '@odere-pro/ui-components-kit-test-kit/wait.ts';
import { keepPage, startExample, type Play } from '../shared/story.ts';
import AccountMenu from './AccountMenu.svelte';
import { bindAccountMenu } from './account-menu.ts';

const start = async (canvas: HTMLElement) => {
  await startExample(canvas, appNavList.bindAppNavs, menuList.bindMenus, bindAccountMenu);
  return within(canvas);
};

const trigger = (canvas: HTMLElement) => within(canvas).getByRole('button', { name: 'Account' });

export default {
  title: 'Compositions/Overlays/Examples/Account menu',
  id: 'components-account-menu',
  component: AccountMenu,
  parameters: { layout: 'fullscreen' },
  beforeEach: keepPage,
};

export const Default = {
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    trigger(canvasElement).focus();
    await userEvent.keyboard('{Enter}s{Enter}');
    await expect(canvas.getByRole('heading', { name: 'Settings' })).toHaveFocus();
    await userEvent.click(canvas.getByRole('button', { name: 'Back to the orders' }));
    await expect(canvas.getByRole('heading', { name: 'Orders of today' })).toHaveFocus();
    const pages = within(canvas.getByRole('navigation', { name: 'Pages' }));
    await expect(pages.getByRole('link', { name: 'Orders' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    await userEvent.click(pages.getByRole('link', { name: 'Reports' }));
    await expect(canvas.getByRole('heading', { name: 'Reports' })).toHaveFocus();
    await expect(pages.getByRole('link', { name: 'Reports' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    await userEvent.click(pages.getByRole('link', { name: 'Orders' }));
  },
};

export const Open = {
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    await userEvent.click(trigger(canvasElement));
    const list = canvas.getByRole('menu', { name: 'Account' });
    await settled(list);
    await expect(list.getBoundingClientRect().right).toBeLessThanOrEqual(
      document.documentElement.offsetWidth - 8,
    );
    await expect(canvas.getByRole('menuitem', { name: 'Your profile' })).toHaveFocus();
  },
};

export const SignedOut = {
  play: async ({ canvasElement }: Play) => {
    const canvas = await start(canvasElement);
    await userEvent.click(trigger(canvasElement));
    await userEvent.click(canvas.getByRole('menuitem', { name: 'Sign out' }));
    await expect(canvas.getByRole('heading', { name: 'You are signed out' })).toHaveFocus();
    await expect(canvas.queryByRole('button', { name: 'Account' })).toBeNull();
    await expect(canvas.queryByRole('link', { name: 'Orders' })).toBeNull();
  },
};
