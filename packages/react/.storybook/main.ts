import type { StorybookConfig } from '@storybook/react-vite';
import { storyCode } from '@odere-pro/ui-components-kit-test-kit/code/plugin.ts';
import { ownParts } from '../own-parts.ts';
import { testBinds } from '../test-binds.ts';
import { screenOrder, subgroups } from './groups.ts';

const faultStories: Record<string, string[]> = {
  '1': ['../src/a11y-fault/AnyMode.stories.ts'],
  dark: ['../src/a11y-fault/DarkMode.stories.ts'],
};

const markdownParts = [
  'github-slugger',
  'mdast-util-from-markdown',
  'mdast-util-gfm',
  'micromark-extension-gfm',
].map((name) => `@odere-pro/ui-components-kit-markdown > ${name}`);

const config: StorybookConfig = {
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
  framework: { name: '@storybook/react-vite', options: { strictMode: true } },
  typescript: { reactDocgen: false },
  viteFinal: (vite) => ({
    ...vite,
    plugins: [storyCode({ library: 'react' }), testBinds(), ...(vite.plugins ?? [])],
    resolve: {
      ...vite.resolve,
      alias: ownParts,
    },
    optimizeDeps: {
      ...vite.optimizeDeps,
      include: [...(vite.optimizeDeps?.include ?? []), 'react-dom/server', ...markdownParts],
    },
  }),
};

export default config;
