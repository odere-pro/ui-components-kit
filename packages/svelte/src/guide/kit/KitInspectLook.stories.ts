import { expect, userEvent, waitFor } from 'storybook/test';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import { bindKit } from './bind.ts';
import InspectLooks from './example/InspectLooks.svelte';
import { lookOf } from './live.ts';
import { colourOf, pixelsOf } from './tokens.ts';

type Play = { canvasElement: HTMLElement };
type Look = { corner?: string; border?: string; fill?: string; high?: string };

const looks: Readonly<Record<string, Readonly<Record<string, Look>>>> = {
  Button: {
    'Button "Save"': { corner: 'radius.control', fill: 'color.seal', high: 'height.control' },
    'Button "Cancel"': { corner: 'radius.control', fill: 'color.fill.quiet' },
    'Button "All"': { fill: 'color.text' },
    'Button "Errors"': { corner: 'radius.control', fill: 'color.fill.quiet' },
  },
  'Large button': {
    'Button "Start a run"': { corner: 'radius.large', high: 'height.large' },
  },
  Badge: { 'Badge "Done"': { corner: 'radius.small', border: 'color.line' } },
  Field: {
    'Field 1': { corner: 'radius.control', border: 'color.subtle' },
    'Field: control 1': {
      corner: 'radius.control',
      border: 'color.subtle',
      high: 'height.control',
    },
  },
  Card: { Card: { corner: 'radius.large', fill: 'color.surface' } },
  Table: {
    Table: { border: 'color.line' },
    'Table: cell 1': { border: 'color.line', high: 'size.row.comfortable' },
  },
  Dialog: { Dialog: { corner: 'radius.dialog', fill: 'color.surface' } },
  Menu: {
    Menu: { corner: 'radius.large', border: 'color.line', fill: 'color.surface' },
    'Menu: list': { corner: 'radius.large', border: 'color.line', fill: 'color.surface' },
    'Menu: entry "Rename"': { corner: 'radius.control', high: 'height.control' },
  },
};

const starts: Readonly<Record<string, string>> = {
  Button: 'Buttons',
  'Large button': 'Button "Start a run"',
  Badge: 'Badge "Done"',
  Field: 'Field: control 1',
  Card: 'Card',
  Table: 'Table',
  Dialog: 'Dialog',
  Menu: 'Menu: list',
};

const rowOf = (tool: HTMLElement, term: string): string => {
  const rows = [...tool.querySelectorAll<HTMLElement>('[data-kit-facts] > div')];
  const row = rows.find((each) => each.querySelector('dt')?.textContent === term);
  if (row === undefined) throw new Error(`the panel has no row "${term}"`);
  return [...row.querySelectorAll('dd')].map((value) => value.textContent).join('; ');
};

const asksFor = async (tool: HTMLElement, { corner, border, fill, high }: Look) => {
  const look = lookOf(tool);
  if (corner !== undefined) {
    await expect(rowOf(tool, 'Corner')).toContain(`${String(pixelsOf(corner))} px`);
    await expect(rowOf(tool, 'Corner')).toContain(corner);
  }
  if (border !== undefined) {
    await expect(rowOf(tool, 'Border')).toContain(`${String(pixelsOf('border.width'))} px`);
    await expect(rowOf(tool, 'Border')).toContain(colourOf(border, look));
    await expect(rowOf(tool, 'Border')).toContain(border);
  }
  if (fill !== undefined) {
    await expect(rowOf(tool, 'Fill')).toContain(colourOf(fill, look));
    await expect(rowOf(tool, 'Fill')).toContain(fill);
  }
  if (high !== undefined)
    await expect(rowOf(tool, 'Size')).toContain(`${String(pixelsOf(high))} px high ${high}`);
};

export default {
  title: 'Guide/00 Kit inspect/Look',
  component: InspectLooks,
  tags: ['!dev', 'visual-none'],
  parameters: { layout: 'fullscreen' },
};

export const GapNamesItsPieces = {
  play: async ({ canvasElement }: Play) => {
    bindKit(canvasElement);
    const gapOf = async (title: string, name: string) => {
      const tool = firstOf<HTMLElement>(canvasElement, `[aria-label="Inspect: ${title}"]`);
      const select = firstOf<HTMLSelectElement>(tool, '[data-kit-choice] select');
      await userEvent.selectOptions(select, name);
      return rowOf(tool, 'Gap inside');
    };
    await expect(await gapOf('Field', 'Field 1')).toBe(
      '8 px between the label and the control space.3; 5 px between the control and the help space.2',
    );
    await expect(await gapOf('Card', 'Card')).toBe(
      '13 px between the text and the buttons space.4; 8 px in 3 places: kicker to title, title to text, button "Open" to button "Share" space.3',
    );
    await expect(await gapOf('Badge', 'Badge "Done"')).toBe(
      '5 px between the mark and the text space.2',
    );
  },
};

export const EachComponentHasTheLookOfItsTokens = {
  play: async ({ canvasElement }: Play) => {
    bindKit(canvasElement);
    const tools = [...canvasElement.querySelectorAll<HTMLElement>('[data-kit-inspect]')];
    const titles = tools.map((tool) => tool.getAttribute('aria-label')?.replace('Inspect: ', ''));
    await expect(titles).toEqual(Object.keys(looks));
    for (const [index, tool] of tools.entries()) {
      const title = titles[index] ?? '';
      const select = firstOf<HTMLSelectElement>(tool, '[data-kit-choice] select');
      await waitFor(() => expect(select.selectedOptions[0]?.text).toBe(starts[title]));
      for (const [name, look] of Object.entries(looks[title] ?? {})) {
        await userEvent.selectOptions(select, name);
        await asksFor(tool, look);
      }
      for (const option of select.options) {
        await expect(option.text, title).not.toMatch(/\bgroup\b/i);
        await userEvent.selectOptions(select, option.text);
        await expect(rowOf(tool, 'Gap inside'), title).not.toMatch(/\bgroup\b/);
      }
    }
  },
};
