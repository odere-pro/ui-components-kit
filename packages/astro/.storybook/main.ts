import type { StorybookConfig } from '@storybook-astro/framework';

const faultStories: Record<string, string[]> = {
  '1': ['../src/a11y-fault/AnyMode.stories.ts'],
  dark: ['../src/a11y-fault/DarkMode.stories.ts'],
};

const config: StorybookConfig = {
  stories: [
    '../src/components/**/*.stories.ts',
    '../src/guide/**/*.stories.ts',
    ...(faultStories[process.env.A11Y_FAULT ?? ''] ?? []),
  ],
  addons: ['@storybook/addon-a11y', '@storybook/addon-themes', '@storybook/addon-vitest'],
  core: { disableTelemetry: true },
  framework: {
    name: '@storybook-astro/framework',
    options: {},
  },
};

export default config;
