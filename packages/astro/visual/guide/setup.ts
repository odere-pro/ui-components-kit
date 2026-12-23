import { afterEach } from 'vitest';
import { commands, page } from 'vitest/browser';
import { addStyle, fitPage, loadFonts } from '../storyPage.ts';
import { START } from './specimenImage.ts';
import { specimens } from '../../src/guide/specimens/index.ts';

const WIDTH = 1440;
const PAGE_STYLE = 'body { min-block-size: 0 !important; padding: 0 !important; }';

const measured = () => {
  const section = document.querySelector('[data-guide-part]')?.getAttribute('data-guide-part');
  return specimens.filter((specimen) => specimen.section === section);
};

const measure = async () => {
  await loadFonts();
  await fitPage(WIDTH, false, 0);
  await page.viewport(WIDTH, document.documentElement.scrollHeight + START * 2);
  await commands.compareGuide(measured());
};

afterEach(async ({ task }) => {
  const meta = task.meta as { storyId?: string };
  if (meta.storyId === undefined || task.result?.state === 'fail') return;
  const frame = addStyle(PAGE_STYLE);
  try {
    await measure();
  } finally {
    frame.remove();
  }
});
