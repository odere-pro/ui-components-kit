import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import ScreensApp from './sections/ScreensApp.astro';
import ScreensPhone from './sections/ScreensPhone.astro';

describe('C-3 a screen of the guide has one seal button', () => {
  it.each([
    ['the app screen', ScreensApp],
    ['the phone screen', ScreensPhone],
  ])('%s', async (_name, screen) => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(screen, { props: { mode: 'light' } });
    const seals = html.match(/<button[^>]*data-seal[^>]*>/g) ?? [];
    expect(seals).toHaveLength(1);
    expect(seals[0]).toContain('data-value="apply"');
  });
});
