import { fileURLToPath } from 'node:url';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vitest/config';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
import { storyCode } from '@odere-pro/ui-components-kit-test-kit/code/plugin.ts';
import { modes } from './.storybook/modes.ts';
import { ownParts } from './own-parts.ts';

const configDir = fileURLToPath(new URL('./.storybook', import.meta.url));
const only = process.env.A11Y_MODE;
const storyModes = modes.filter((mode) => only === undefined || only === mode);

export default defineConfig({
  test: {
    projects: [
      {
        plugins: [storyCode({ library: 'svelte' }), svelte()],
        resolve: { alias: ownParts },
        test: {
          name: 'unit',
          include: ['{.storybook,src,visual,facts}/**/*.test.ts'],
          environment: 'node',
        },
      },
      ...storyModes.map((mode) => ({
        plugins: [storybookTest({ configDir })],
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
