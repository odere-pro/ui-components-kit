import type { StorybookConfig } from '@storybook-astro/framework';
import { advicePlugin } from '@odere-pro/ui-components-kit-test-kit/advice/plugin.ts';
import { makeFacts } from '../facts/build.ts';
import { screenOrder, subgroups } from './groups.ts';
import { liveRenderer } from './live/plugins.ts';

const faultStories: Record<string, string[]> = {
  '1': ['../src/a11y-fault/AnyMode.stories.ts'],
  dark: ['../src/a11y-fault/DarkMode.stories.ts'],
};

type DocsProvider = { options?: Record<string, unknown> };

const experimental_docgenProvider = (known: DocsProvider[] = []): DocsProvider[] =>
  known.map((entry) => ({ ...entry, options: { ...entry.options, prerendered: false } }));

const advice = () => advicePlugin(() => makeFacts('').files);

const config: StorybookConfig = {
  viteFinal: (vite, { configType }) => ({
    ...vite,
    plugins: [
      ...(configType === 'PRODUCTION' ? [liveRenderer] : []),
      advice(),
      ...(vite.plugins ?? []),
    ],
  }),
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
    '@odere-pro/ui-components-kit-test-kit/advice/preset.ts',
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
