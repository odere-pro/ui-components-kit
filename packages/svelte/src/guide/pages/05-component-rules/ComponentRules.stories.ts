import { firstOf, tokenOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { playSeconds } from '@odere-pro/ui-components-kit-test-kit/motion.ts';
import { settled } from '@odere-pro/ui-components-kit-test-kit/wait.ts';
import { expect, userEvent, waitFor } from 'storybook/test';
import ComponentRulesPage from './ComponentRulesPage.svelte';

type Play = { canvasElement: HTMLElement };

const forScript = { timeout: 5000 };

export default {
  title: 'Guide/05 Component rules',
  component: ComponentRulesPage,
  parameters: { layout: 'fullscreen' },
};

const cellOf = (root: HTMLElement, part: string, state: string): HTMLElement => {
  const cells = [...root.querySelectorAll<HTMLElement>(`[data-part-name="${part}"]`)];
  const cell = cells.find((each) => each.previousElementSibling?.textContent === state);
  if (cell === undefined) throw new Error(`no ${state} of ${part}`);
  return cell;
};

const fillOf = (element: Element): string => getComputedStyle(element).backgroundColor;

const asFill = (name: string): string => {
  const probe = document.createElement('i');
  probe.style.background = tokenOf(name);
  document.body.append(probe);
  const fill = fillOf(probe);
  probe.remove();
  return fill;
};

const demoOf = (root: HTMLElement, name: string): HTMLElement =>
  firstOf<HTMLElement>(root, `[data-motion="${name}"]`);

const press = (demo: HTMLElement) =>
  userEvent.click(firstOf<HTMLButtonElement>(demo, '[data-motion-play] button'));

const isReady = async ({ canvasElement }: Play) => {
  const area = firstOf<HTMLElement>(canvasElement, '[data-motion-area]');
  const toast = firstOf<HTMLElement>(area, '[data-ui-toast]');
  const close = firstOf<HTMLElement>(toast, 'button[data-value="dismiss"]');
  await waitFor(() => expect(area).toHaveAttribute('data-ready'), forScript);
  await settled(toast);
  await waitFor(() => expect(close).toBeVisible(), forScript);
};

const showsStates = async ({ canvasElement }: Play) => {
  const quiet = (state: string) => firstOf(cellOf(canvasElement, 'quiet', state), 'button');
  const hovered = asFill('--ui-color-fill-quiet-hover');
  const pressed = asFill('--ui-color-fill-quiet-pressed');
  await waitFor(() => expect(fillOf(quiet('Hover'))).toBe(hovered), forScript);
  await waitFor(() => expect(fillOf(quiet('Pressed'))).toBe(pressed));
  await expect(getComputedStyle(quiet('Focus')).outlineWidth).toBe(tokenOf('--ui-focus-width'));
  await expect(fillOf(quiet('Default, try it'))).toBe(asFill('--ui-color-fill-quiet'));
};

const showsOpenToggle = async ({ canvasElement }: Play) => {
  const open = firstOf<HTMLElement>(canvasElement, '#parts button[aria-expanded="true"]');
  const pressed = open.nextElementSibling;
  if (pressed === null) throw new Error('no toggle next to the open one');
  await expect(pressed).toHaveAttribute('aria-pressed', 'true');
  await expect(open).not.toHaveAttribute('aria-pressed');
  await expect(fillOf(open)).toBe(fillOf(pressed));
  await expect(fillOf(open)).toBe(asFill('--ui-color-text'));
};

const namesCorners = async ({ canvasElement }: Play) => {
  const corners = [...canvasElement.querySelectorAll('[data-corners] > div')].map((each) => {
    const shown = firstOf(each, 'input, .ui-badge, .ui-button, .ui-card, .rules-window');
    return [
      getComputedStyle(shown).borderTopLeftRadius,
      firstOf(each, ':scope > h3').textContent,
    ] as const;
  });
  await expect(corners).toHaveLength(5);
  for (const [corner, title] of corners) {
    await expect(title.trim()).toMatch(new RegExp(`, ${Number.parseFloat(corner)} px$`));
  }
};

const keepsDialog = async ({ canvasElement }: Play) => {
  const dialog = firstOf<HTMLDialogElement>(canvasElement, '#rules-dialog');
  const inspector = dialog.closest('[data-kit-inspect]') ?? dialog;
  const piece = firstOf<HTMLSelectElement>(inspector, '[data-kit-choice] select');
  const facts = firstOf(inspector, '[data-kit-facts]');
  await waitFor(() => expect(facts).toHaveTextContent('Size'), forScript);
  await userEvent.click(firstOf(dialog, 'button[data-value="dismiss"]'));
  await expect(dialog).toBeVisible();
  await waitFor(() => expect(piece).toHaveDisplayValue('Button "Cancel"'));
  await userEvent.selectOptions(piece, 'Dialog');
};

const centresDialog = async ({ canvasElement }: Play) => {
  const dialog = firstOf<HTMLDialogElement>(canvasElement, '#rules-try-dialog');
  await userEvent.click(firstOf(canvasElement, '[data-ui-dialog-open="rules-try-dialog"]'));
  await waitFor(async () => {
    const { top, bottom } = dialog.getBoundingClientRect();
    await expect(Math.abs(top - (window.innerHeight - bottom))).toBeLessThanOrEqual(2);
  });
  await userEvent.click(firstOf(dialog, 'button[data-value="dismiss"]'));
  await expect(dialog).not.toBeVisible();
};

const playsMotion = async ({ canvasElement }: Play) => {
  const working = demoOf(canvasElement, 'working');
  const title = firstOf(working, '[data-part="title"]');
  await press(working);
  await expect(playSeconds(title)).toBe(2);

  const toast = firstOf<HTMLElement>(demoOf(canvasElement, 'toast'), '[data-ui-toast]');
  await userEvent.click(firstOf(toast, 'button[data-value="dismiss"]'));
  await expect(toast).not.toHaveTextContent('The report is saved.');
  await press(demoOf(canvasElement, 'toast'));
  await expect(playSeconds(toast)).toBe(0.2);
  await waitFor(() => expect(toast).toHaveTextContent('The report is saved.'));

  const list = firstOf<HTMLElement>(canvasElement, '[data-scroll]');
  await press(demoOf(canvasElement, 'scroll'));
  await waitFor(() => expect(list.scrollTop).toBeGreaterThan(list.clientHeight));

  await userEvent.click(firstOf(canvasElement, '[data-motion-reduced] input'));
  await press(working);
  await expect(playSeconds(title)).toBe(0);
  await userEvent.click(firstOf(canvasElement, '[data-motion-reduced] input'));
};

export const Page = {
  play: async (play: Play) => {
    await isReady(play);
    await showsStates(play);
    await showsOpenToggle(play);
    await namesCorners(play);
    await keepsDialog(play);
    await centresDialog(play);
    await playsMotion(play);
  },
};
