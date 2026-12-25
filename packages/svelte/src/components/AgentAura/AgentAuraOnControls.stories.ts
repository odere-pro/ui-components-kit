import { compose, menuList } from '@odere-pro/ui-components-kit-core';
import { expect, userEvent } from 'storybook/test';
import { colourOf } from '@odere-pro/ui-components-kit-test-kit/colour.ts';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { auraGap, auraIsGone, auraShows } from '../../test/aura.ts';
import { bindAuraControl, controlIn } from '../../test/aura-control.ts';
import { auraControls, type AuraControlName } from '../../test/aura-controls.ts';
import { stopComponentScripts } from '../../test/component-scripts.ts';
import AuraControl from '../../test/AuraControl.svelte';

type Play = { canvasElement: HTMLElement; args: { control: AuraControlName } };

const hostIn = (place: HTMLElement): HTMLElement =>
  place.querySelector<HTMLElement>('[data-part="box"]') ??
  firstOf(place, '.ui-agent-aura, .ui-composer');

const hasTheRing = async (page: HTMLElement, control: HTMLElement) => {
  await expect(control).toHaveFocus();
  const { outlineStyle, outlineWidth, outlineColor } = getComputedStyle(control);
  await expect(`${outlineWidth} ${outlineStyle} ${outlineColor}`).toBe(
    `2px solid ${colourOf(page, '--ui-color-focus')}`,
  );
};

const showsEachState = async ({ canvasElement, args }: Play) => {
  stopComponentScripts();
  const page = firstOf<HTMLElement>(canvasElement, '[data-aura-control]');
  menuList.bindMenus(page);
  compose.bindComposers(page);
  bindAuraControl(page);
  const { state } = auraControls[args.control];
  const press = async (name: string) => {
    const button = firstOf(page, `[data-switches] button[data-value="${name}"]`);
    await userEvent.click(button);
    return button.getAttribute('aria-pressed');
  };
  const words = page.querySelector('[data-words]');
  const enabled = firstOf<HTMLElement>(page, '[data-place="enabled"]');
  const control = controlIn(enabled);
  const host = hostIn(enabled);
  await auraShows(host);
  if (words) await expect(words).toHaveTextContent(state);
  await expect(await press('focus')).toBe('true');
  await expect(control).toHaveFocus();
  if (args.control !== 'Composer') {
    await hasTheRing(page, control);
    if (control.offsetHeight > 24) await expect(auraGap(host, control)).toBe(3);
  }
  await expect(await press('working')).toBe('false');
  await auraIsGone(host);
  if (words) await expect(words).toHaveTextContent('No agent works');
  await expect(control).toHaveFocus();
  await press('working');
  await auraShows(host);
  if (page.querySelector('[data-place="disabled"]') !== null) {
    await expect(await press('disabled')).toBe('true');
    const disabled = firstOf<HTMLElement>(page, '[data-place="disabled"]');
    await expect(controlIn(disabled)).toBeVisible();
    await expect(controlIn(disabled)).toBeDisabled();
    await expect(enabled).not.toBeVisible();
    await auraShows(hostIn(disabled));
    await press('disabled');
    await expect(enabled).toBeVisible();
  }
  if (enabled.contains(document.activeElement)) await expect(await press('focus')).toBe('false');
  await expect(control).not.toHaveFocus();
};

export default {
  title: 'Components/AI overlay/AgentAura',
  id: 'components-agentaura-control',
  component: AuraControl,
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  play: showsEachState,
};

export const Button = { args: { control: 'Button' } };
export const SealButton = { args: { control: 'SealButton' } };
export const Field = { args: { control: 'Field' } };
export const TextArea = { args: { control: 'TextArea' }, name: 'TextArea' };
export const FileField = { args: { control: 'FileField' }, name: 'FileField' };
export const Slider = { args: { control: 'Slider' } };
export const Select = { args: { control: 'Select' } };
export const MultiSelect = { args: { control: 'MultiSelect' }, name: 'MultiSelect' };
export const Autocomplete = { args: { control: 'Autocomplete' } };
export const Checkbox = { args: { control: 'Checkbox' } };
export const Option = { args: { control: 'Option' } };
export const Menu = { args: { control: 'Menu' } };
export const Composer = { args: { control: 'Composer' } };
