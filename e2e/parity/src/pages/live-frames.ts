import type { Page } from 'playwright';

type Preview = { channel?: { last: (event: string) => unknown[] | undefined } };

const loadNow = (): void => {
  for (const frame of document.querySelectorAll('iframe')) frame.loading = 'eager';
};

const areShown = (): boolean =>
  [...document.querySelectorAll('iframe')].every(({ contentWindow }) => {
    if (contentWindow === null) return false;
    const preview = Reflect.get(contentWindow, '__STORYBOOK_PREVIEW__') as Preview | undefined;
    return preview?.channel?.last('storyFinished') !== undefined;
  });

export const waitForFrames = async (page: Page, timeout: number): Promise<void> => {
  await page.evaluate(loadNow);
  await page.waitForFunction(areShown, undefined, { timeout });
};
