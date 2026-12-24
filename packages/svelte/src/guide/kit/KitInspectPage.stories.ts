import { expect, waitFor } from 'storybook/test';
import ComponentRulesPage from '../pages/05-component-rules/ComponentRulesPage.svelte';
import { bindKit } from './bind.ts';

type Play = { canvasElement: HTMLElement };

const looksIn = (tool: HTMLElement): string[] =>
  [...tool.querySelectorAll<HTMLElement>('[data-kit-facts] > div')]
    .filter((row) => /^(Corner|Border|Fill)$/.test(row.querySelector('dt')?.textContent ?? ''))
    .flatMap((row) => [...row.querySelectorAll('code')].map(({ textContent }) => textContent));

export default {
  title: 'Guide/00 Kit inspect/Page',
  component: ComponentRulesPage,
  tags: ['!dev', 'visual-none'],
  parameters: { layout: 'fullscreen' },
};

export const EachInspectorStartsOnAPieceWithALook = {
  play: async ({ canvasElement }: Play) => {
    bindKit(canvasElement);
    const tools = [...canvasElement.querySelectorAll<HTMLElement>('[data-kit-inspect]')];
    await expect(tools.length).toBeGreaterThan(0);
    for (const tool of tools)
      await waitFor(() =>
        expect(looksIn(tool), tool.getAttribute('aria-label') ?? '').not.toEqual([]),
      );
  },
};
