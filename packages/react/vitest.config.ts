import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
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
        plugins: [storyCode({ library: 'react' }), react()],
        resolve: { alias: ownParts },
        test: {
          name: 'unit',
          include: ['{.storybook,src,visual,facts}/**/*.test.{ts,tsx}'],
          environment: 'node',
          setupFiles: ['./src/test/react-warnings.ts'],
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
