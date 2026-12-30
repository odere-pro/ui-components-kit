import { progress, scrollspy } from '@odere-pro/ui-components-kit-core';
import { expect } from 'storybook/test';
import { firstOf } from './computed.ts';
import { addParts, leavePage, scrollTo, scrollToShare } from './nav-page.ts';

const partsOf = (name: string, numbers: string[]) =>
  numbers.map((number) => ({ number, id: `${name}-${number}`, sections: [] }));

export const namesThePart = async (canvas: HTMLElement): Promise<void> => {
  const line = firstOf<HTMLElement>(canvas, 'p');
  const start = line.textContent;
  const main = addParts(canvas, partsOf('read', ['1', '2', '3']));
  const stop = scrollspy.bindPageScrollspy(window);
  try {
    for (const number of ['1', '3', '2']) {
      await scrollTo(`read-${number}`);
      await expect(line.textContent).toBe(`Part ${number} of the long guide, which has 3 parts`);
    }
  } finally {
    stop();
    leavePage(main);
    line.textContent = start;
  }
};

export const startsBeforeTheParts = async (canvas: HTMLElement): Promise<void> => {
  const line = firstOf<HTMLElement>(canvas, 'p');
  const landing = document.createElement('div');
  landing.style.blockSize = '200vh';
  canvas.append(landing);
  const main = addParts(canvas, partsOf('start', ['1', '2']));
  const stop = scrollspy.bindPageScrollspy(window);
  try {
    await scrollToShare(0);
    await expect(line.textContent).toBe('Start');
    await scrollTo('start-1');
    await expect(line.textContent).toBe('Part 1 of 2');
    await scrollToShare(0);
    await expect(line.textContent).toBe('Start');
  } finally {
    stop();
    leavePage(main);
    landing.remove();
    await scrollToShare(0);
    progress.watchProgress(canvas, window)();
    line.textContent = 'Start';
  }
};
