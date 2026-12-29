import type { StorybookConfig } from '@storybook/svelte-vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { advicePlugin } from '@odere-pro/ui-components-kit-test-kit/advice/plugin.ts';
import { storyCode } from '@odere-pro/ui-components-kit-test-kit/code/plugin.ts';
import { makeFacts } from '../facts/build.ts';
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

const advice = () => advicePlugin(() => makeFacts('').files);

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
  framework: { name: '@storybook/svelte-vite', options: { docgen: false } },
  viteFinal: (vite) => ({
    ...vite,
    plugins: [
      storyCode({ library: 'svelte' }),
      testBinds(),
      advice(),
      svelte(),
      ...(vite.plugins ?? []),
    ],
    resolve: {
      ...vite.resolve,
      alias: ownParts,
    },
    optimizeDeps: {
      ...vite.optimizeDeps,
      include: [...(vite.optimizeDeps?.include ?? []), ...markdownParts],
    },
  }),
};

export default config;
