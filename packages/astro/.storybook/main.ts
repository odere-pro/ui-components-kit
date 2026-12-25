import type { StorybookConfig } from '@storybook-astro/framework';
import { screenOrder, subgroups } from './groups.ts';
import { liveRenderer } from './live/plugins.ts';

const faultStories: Record<string, string[]> = {
  '1': ['../src/a11y-fault/AnyMode.stories.ts'],
  dark: ['../src/a11y-fault/DarkMode.stories.ts'],
};

type DocsProvider = { options?: Record<string, unknown> };

const experimental_docgenProvider = (known: DocsProvider[] = []): DocsProvider[] =>
  known.map((entry) => ({ ...entry, options: { ...entry.options, prerendered: false } }));

const config: StorybookConfig = {
  viteFinal: (vite, { configType }) =>
    configType === 'PRODUCTION'
      ? { ...vite, plugins: [liveRenderer, ...(vite.plugins ?? [])] }
      : vite,
  stories: [
    '../src/components/*/example/*.stories.ts',
    '../src/components/*/*.stories.ts',
    '../src/components/*/stories/*.stories.ts',
    '../src/compositions/**/*.stories.ts',
    '../src/screens/**/*.stories.ts',
    '../src/guide/**/*.stories.ts',
    ...(faultStories[process.env.A11Y_FAULT ?? ''] ?? []),
  ],
  addons: [
    '@odere-pro/ui-components-kit-test-kit/code/preset.ts',
    '@storybook/addon-a11y',
    '@storybook/addon-themes',
    '@storybook/addon-vitest',
  ],
  storySorts: [
    {
      method: 'alphabetical',
      order: [
        'Guide',
        'Components',
        [...subgroups.Components],
        'Compositions',
        [...subgroups.Compositions],
        'Layouts',
        ['Frame', 'DocLayout', 'Part', 'Section'],
        'Examples',
        screenOrder,
      ],
    },
  ],
  core: { disableTelemetry: true },
  framework: {
    name: '@storybook-astro/framework',
    options: {},
  },
};

export default { ...config, experimental_docgenProvider };
