import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';
import type { BrowserCommand } from 'vitest/node';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
import { modes } from '../.storybook/modes.ts';
import { renderServerReady } from '../src/test/renderServerReady.ts';
import { baselineReporter } from './baselineReporter.ts';

const pathOf = (relative: string) => fileURLToPath(new URL(relative, import.meta.url));
const only = process.env.VISUAL_MODE;
const ran = modes.filter((mode) => only === undefined || only === mode);
const baselineDir = pathOf('./baselines');
const outDir = pathOf('./out');

const emulateMedia: BrowserCommand<['print' | null]> = async ({ page }, media) => {
  await page.emulateMedia({ media });
};

declare module 'vitest/browser' {
  interface BrowserCommands {
    emulateMedia: (media: 'print' | null) => Promise<void>;
  }
}

export default defineConfig({
  root: pathOf('..'),
  test: {
    attachmentsDir: join(tmpdir(), 'visual-attachments'),
    reporters: ['default', baselineReporter(baselineDir, ran)],
    projects: ran.map((mode) => ({
      plugins: [
        storybookTest({ configDir: pathOf('../.storybook') }),
        renderServerReady([{ component: pathOf('../src/test/RenderServerWarmUp.astro') }]),
      ],
      define: { 'import.meta.env.VITE_STORY_MODE': JSON.stringify(mode) },
      test: {
        name: `visual-${mode}`,
        api: { allowWrite: true },
        setupFiles: [pathOf('./setup.ts')],
        hookTimeout: 120_000,
        browser: {
          enabled: true,
          headless: true,
          provider: playwright({ launchOptions: { args: ['--disable-partial-raster'] } }),
          instances: [{ browser: 'chromium' as const }],
          commands: { emulateMedia },
          expect: {
            toMatchScreenshot: {
              timeout: 30_000,
              comparatorName: 'pixelmatch' as const,
              comparatorOptions: { threshold: 0, includeAA: true, allowedMismatchedPixels: 0 },
              resolveScreenshotPath: ({ arg, ext }: { arg: string; ext: string }) =>
                `${baselineDir}/${arg}${ext}`,
              resolveDiffPath: ({ arg, ext }: { arg: string; ext: string }) =>
                `${outDir}/${arg}${ext}`,
            },
          },
        },
      },
    })),
  },
});
