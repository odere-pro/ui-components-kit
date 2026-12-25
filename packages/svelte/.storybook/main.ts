import type { StorybookConfig } from '@storybook/svelte-vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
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
    '../src/components/**/*.stories.ts',
    '../src/compositions/**/*.stories.ts',
    '../src/screens/**/*.stories.ts',
    '../src/guide/**/*.stories.ts',
    ...(faultStories[process.env.A11Y_FAULT ?? ''] ?? []),
  ],
  addons: ['@storybook/addon-a11y', '@storybook/addon-themes', '@storybook/addon-vitest'],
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
    plugins: [testBinds(), svelte(), ...(vite.plugins ?? [])],
    optimizeDeps: {
      ...vite.optimizeDeps,
      include: [...(vite.optimizeDeps?.include ?? []), ...markdownParts],
    },
  }),
};

export default config;
