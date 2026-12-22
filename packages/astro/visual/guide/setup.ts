import { afterEach } from 'vitest';
import { commands, page } from 'vitest/browser';
import defaultTokens from '@odere-pro/tokens/tokens.css?inline';
import { addStyle, fitPage, loadFonts } from '../storyPage.ts';
import { guideFontStyle } from './guideFonts.ts';
import { START } from './specimenImage.ts';
import { specimens } from '../../src/guide/specimens/index.ts';

const WIDTH = 1440;
const PAGE_STYLE = 'body { min-block-size: 0 !important; padding: 0 !important; }';

const measured = () => {
  const section = document.querySelector('[data-guide-part]')?.getAttribute('data-guide-part');
  return specimens.filter((specimen) => specimen.section === section);
};

const measure = async (name: 'shipped' | 'guide-fonts') => {
  await loadFonts();
  await fitPage(WIDTH, false, 0);
  await page.viewport(WIDTH, document.documentElement.scrollHeight + START * 2);
  await commands.compareGuide(name, measured());
};

afterEach(async ({ task }) => {
  const meta = task.meta as { storyId?: string };
  if (meta.storyId === undefined || task.result?.state === 'fail') return;
  const frame = addStyle(PAGE_STYLE);
  const added = [frame];
  try {
    await measure('shipped');
    added.push(addStyle(guideFontStyle(defaultTokens)));
    await measure('guide-fonts');
  } finally {
    for (const style of added) style.remove();
  }
});
