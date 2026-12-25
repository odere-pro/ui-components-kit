import { expect } from 'storybook/test';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { auraCorner, auraShows, bindAuras, weakestEdge } from '../../test/aura.ts';
import AuraControls from '../../test/AuraControls.svelte';

type Play = { canvasElement: HTMLElement };

const corners = ['10px', '12px', '10px', '17px', '10px', '10px', '13px'];

const hostsOf = (canvas: HTMLElement) =>
  [...canvas.querySelectorAll('.ui-agent-aura, .ui-composer')].map((root) =>
    root.matches('.ui-composer') || root.querySelector(':scope > .ui-field') !== null
      ? firstOf(root, '[data-part="box"]')
      : root,
  );

const on =
  (ground: string) =>
  async ({ canvasElement }: Play) => {
    bindAuras(canvasElement);
    const hosts = hostsOf(canvasElement);
    await expect(hosts).toHaveLength(corners.length);
    for (const host of hosts) await auraShows(host);
    await expect(hosts.map(auraCorner)).toEqual(corners);
    await expect(weakestEdge(canvasElement, `--ui-color-${ground}`)).toBeGreaterThanOrEqual(3);
  };

export default {
  title: 'Components/AI overlay/AgentAura/Checks/Controls',
  id: 'components-agentaura-controls',
  component: AuraControls,
  tags: ['!dev'],
  parameters: { layout: 'fullscreen' },
};

export const OnPage = { args: { ground: 'page' }, play: on('page') };

export const OnCard = { args: { ground: 'surface' }, play: on('surface') };

export const OnSide = { args: { ground: 'side' }, play: on('side') };

const globals = { uiTheme: 'classic' };

export const ClassicOnPage = { ...OnPage, globals };

export const ClassicOnCard = { ...OnCard, globals };

export const ClassicOnSide = { ...OnSide, globals };
