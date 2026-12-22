import { diffDecisions, previewDecisions, summary, taskReview } from '@odere-pro/core';
import { expect } from 'storybook/test';
import { specimens } from './specimens/index.ts';

type Play = { canvasElement: HTMLElement };

const WIDTH = '1440px';

export const drawsSection =
  (section: string) =>
  async ({ canvasElement }: Play) => {
    canvasElement.style.inlineSize = WIDTH;
    diffDecisions.bindInlineDiffs(canvasElement);
    previewDecisions.bindChangePreviews(canvasElement);
    summary.bindSummaries(canvasElement);
    taskReview.bindTaskCards(canvasElement);
    await document.fonts.ready;
    for (const { id, story } of specimens.filter((specimen) => specimen.section === section)) {
      const found = [...canvasElement.querySelectorAll(story)];
      await expect(found, id).toHaveLength(1);
      const { width, height } = found[0]?.getBoundingClientRect() ?? new DOMRect();
      await expect(width * height, id).toBeGreaterThan(0);
    }
  };
