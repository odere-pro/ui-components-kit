import { fileURLToPath } from 'node:url';
import { getViteConfig } from 'astro/config';
import { defineConfig } from 'vitest/config';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
import { modes } from './.storybook/modes.ts';
import { renderServerReady } from './src/test/renderServerReady.ts';

const configDir = fileURLToPath(new URL('./.storybook', import.meta.url));
const only = process.env.A11Y_MODE;
const storyModes = modes.filter((mode) => only === undefined || only === mode);
const warmUp = fileURLToPath(new URL('./src/test/RenderServerWarmUp.astro', import.meta.url));
const astroVite = await getViteConfig({})({ mode: 'test', command: 'serve' });

export default defineConfig({
  test: {
    projects: [
      {
        ...astroVite,
        test: {
          name: 'unit',
          include: ['{.storybook,src,visual,facts}/**/*.test.ts'],
          environment: 'node',
        },
      },
      ...storyModes.map((mode) => ({
        plugins: [storybookTest({ configDir }), renderServerReady([{ component: warmUp }])],
        define: { 'import.meta.env.VITE_STORY_MODE': JSON.stringify(mode) },
        test: {
          name: `stories-${mode}`,
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({}),
            instances: [{ browser: 'chromium' as const }],
          },
        },
      })),
    ],
  },
});
