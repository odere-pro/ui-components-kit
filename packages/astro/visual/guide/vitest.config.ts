import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
import { renderServerReady } from '../../src/test/renderServerReady.ts';
import { compareGuide, type Measure, type Target } from './compareGuide.ts';

const pathOf = (relative: string) => fileURLToPath(new URL(relative, import.meta.url));

declare module 'vitest/browser' {
  interface BrowserCommands {
    compareGuide: (measure: Measure, targets: Target[]) => Promise<void>;
  }
}

export default defineConfig({
  root: pathOf('../..'),
  plugins: [
    storybookTest({ configDir: pathOf('../../.storybook'), tags: { include: ['guide'] } }),
    renderServerReady([{ component: pathOf('../../src/test/RenderServerWarmUp.astro') }]),
  ],
  define: { 'import.meta.env.VITE_STORY_MODE': JSON.stringify('light') },
  test: {
    name: 'guide',
    api: { allowWrite: true },
    setupFiles: [pathOf('./setup.ts')],
    hookTimeout: 600_000,
    maxWorkers: 4,
    browser: {
      enabled: true,
      headless: true,
      provider: playwright({ launchOptions: { args: ['--disable-partial-raster'] } }),
      instances: [{ browser: 'chromium' }],
      commands: { compareGuide: compareGuide(pathOf('./guide.html'), pathOf('./out')) },
    },
  },
});
