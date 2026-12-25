import { expect } from 'storybook/test';
import { contrastOn, colourOf } from '@odere-pro/ui-components-kit-test-kit/colour.ts';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { auraGap, auraIsGone, auraShows, bindAuras } from '../../test/aura.ts';
import AuraFocus from '../../test/AuraFocus.svelte';

type Play = { canvasElement: HTMLElement };

const controls = [
  '.ui-button:not([data-seal])',
  '.ui-button[data-seal]',
  'input',
  '.ui-tooltip > .ui-button',
];

const hostOf = (control: HTMLElement) =>
  control.closest<HTMLElement>('[data-part="box"]') ??
  (control.closest('.ui-agent-aura') as HTMLElement);

const ringOf = (control: HTMLElement) => {
  const { outlineStyle, outlineWidth, outlineColor } = getComputedStyle(control);
  return outlineStyle === 'none' ? 'no ring' : `${outlineWidth} ${outlineColor}`;
};

const cases = {
  focused: 'no agent works',
  working: 'an agent works',
  both: 'an agent works, with the focus',
} as const;

const tellApart = async (canvasElement: HTMLElement) => {
  bindAuras(canvasElement);
  const seal = colourOf(canvasElement, '--ui-color-focus');
  const ring = `2px ${seal}`;
  await expect(contrastOn(seal, colourOf(canvasElement, '--ui-color-page'))).toBeGreaterThanOrEqual(
    3,
  );
  for (const selector of controls) {
    const of = (name: string) =>
      firstOf<HTMLElement>(canvasElement, `[data-case="${name}"] ${selector}`);
    const [focused, working, both] = [of(cases.focused), of(cases.working), of(cases.both)];
    focused.focus({ focusVisible: true } as FocusOptions);
    await expect(ringOf(focused)).toBe(ring);
    await auraIsGone(hostOf(focused));
    await expect(ringOf(working)).toBe('no ring');
    await auraShows(hostOf(working));
    both.focus({ focusVisible: true } as FocusOptions);
    await expect(ringOf(both)).toBe(ring);
    await auraShows(hostOf(both));
    await expect(auraGap(hostOf(both), both)).toBe(3);
  }
};

export default {
  title: 'Components/AI overlay/AgentAura/Checks/Focus',
  id: 'components-agentaura-focus',
  component: AuraFocus,
  tags: ['!dev'],
};

const endsOn =
  (name: keyof typeof cases) =>
  async ({ canvasElement }: Play) => {
    await tellApart(canvasElement);
    const last = firstOf<HTMLElement>(canvasElement, `[data-case="${cases[name]}"] button`);
    last.focus({ focusVisible: true } as FocusOptions);
    await expect(last).toHaveFocus();
  };

const globals = { uiTheme: 'classic' };

export const FocusAlone = { play: endsOn('focused') };

export const FocusWithTheAura = { play: endsOn('both') };

export const ClassicFocusAlone = { ...FocusAlone, globals };

export const ClassicFocusWithTheAura = { ...FocusWithTheAura, globals };
