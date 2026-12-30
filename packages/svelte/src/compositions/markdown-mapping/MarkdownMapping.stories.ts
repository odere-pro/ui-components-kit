import { expect } from 'storybook/test';
import { firstOf } from '@odere-pro/ui-components-kit-test-kit/computed.ts';
import MarkdownMapping from './MarkdownMapping.svelte';
import { mapping, titleOf, type Mapped, type MappedPart } from './mapping.ts';

type Play = { canvasElement: HTMLElement; args: { part: MappedPart } };

const boxOf = (root: HTMLElement, selector: string) =>
  firstOf<HTMLElement>(root, selector).getBoundingClientRect();

const drawsThePart = async ({ canvasElement, args }: Play) => {
  const entry: Mapped | undefined = mapping.find(({ part }) => part === args.part);
  if (entry === undefined) throw new Error(`the mapping has no part ${args.part}`);
  await expect(firstOf(canvasElement, 'h1')).toHaveTextContent(titleOf(entry));
  const texts = [...canvasElement.querySelectorAll('header > h1, header > h1 ~ p')];
  const boxes = texts.map((text) => text.getBoundingClientRect());
  for (const [i, box] of boxes.slice(1).entries())
    await expect(box.top - (boxes[i]?.bottom ?? 0)).toBe(21);
  for (const selector of entry.draws)
    await expect(canvasElement.querySelector(`[data-result] ${selector}`), selector).not.toBeNull();
  canvasElement.style.inlineSize = '1000px';
  await expect(boxOf(canvasElement, '[data-source]').top).toBe(
    boxOf(canvasElement, '[data-result]').top,
  );
  canvasElement.style.inlineSize = '320px';
  await expect(boxOf(canvasElement, '[data-result]').top).toBeGreaterThan(
    boxOf(canvasElement, '[data-source]').bottom,
  );
  await expect(canvasElement.scrollWidth).toBeLessThanOrEqual(320);
  canvasElement.style.removeProperty('inline-size');
};

export default {
  title: 'Compositions/Markdown/Component mapping',
  id: 'components-markdown-mapping',
  component: MarkdownMapping,
  parameters: { layout: 'fullscreen' },
  play: drawsThePart,
};

export const Callout = { args: { part: 'Callout' } };
export const CopyButton = { args: { part: 'CopyButton' }, name: 'Code block (CopyButton)' };
export const DataTable = { args: { part: 'DataTable' }, name: 'CSV block (DataTable)' };
export const InlineDiff = { args: { part: 'InlineDiff' }, name: 'Diff block (InlineDiff)' };
export const Divider = { args: { part: 'Divider' } };
export const Footnote = { args: { part: 'Footnote' } };
export const Heading = { args: { part: 'Heading' } };
export const Section = { args: { part: 'Section' }, name: 'Heading of level 2 (Section)' };
export const NotShown = { args: { part: 'NotShown' }, name: 'HTML tag, comment and front matter' };
export const Link = { args: { part: 'Link' } };
export const List = { args: { part: 'List' } };
export const Figure = { args: { part: 'Figure' }, name: 'Picture (Figure)' };
export const InlineFigure = { args: { part: 'InlineFigure' }, name: 'Picture in a line' };
export const Quote = { args: { part: 'Quote' } };
export const Slot = { args: { part: 'Slot' } };
export const Table = { args: { part: 'Table' } };
export const Toc = { args: { part: 'Toc' }, name: 'Table of contents (Toc)' };
export const Checkbox = { args: { part: 'Checkbox' }, name: 'Task (Checkbox)' };
export const Text = { args: { part: 'Text' } };
