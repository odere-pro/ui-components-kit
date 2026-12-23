import js from '@eslint/js';
import astro from 'eslint-plugin-astro';
import boundaries from 'eslint-plugin-boundaries';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));

const layers = ['tokens', 'css', 'core', 'markdown', 'testing', 'library'];

const allowedFrom = (layer) => layers.slice(0, layers.indexOf(layer));

export default [
  {
    ignores: [
      '**/node_modules/**',
      '**/dist/**',
      '**/.turbo/**',
      '**/.astro/**',
      '**/storybook-static/**',
      'tmp/**',
      '.claude/**',
      'out/**',
      'plugins/**',
      '.venv/**',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended.map((config) => ({
    ...config,
    files: ['**/*.{ts,tsx,mts,astro}'],
  })),
  ...astro.configs.recommended,
  {
    languageOptions: { globals: globals.node },
  },
  {
    files: ['fixtures/*/test/**/*.mjs'],
    languageOptions: { globals: globals.browser },
  },
  {
    files: ['packages/**/*.{js,mjs,ts,tsx,astro}', 'test-kit/**/*.ts'],
    plugins: { boundaries },
    settings: {
      'boundaries/root-path': root,
      'boundaries/elements': [
        { type: 'tokens', pattern: 'packages/tokens/**' },
        { type: 'css', pattern: 'packages/css/**' },
        { type: 'core', pattern: 'packages/core/**' },
        { type: 'markdown', pattern: 'packages/markdown/**' },
        { type: 'testing', pattern: 'test-kit/**' },
        { type: 'library', pattern: 'packages/{astro,svelte,react,icons}/**' },
      ],
    },
    rules: {
      'boundaries/dependencies': [
        'error',
        {
          default: 'disallow',
          policies: layers.map((layer) => ({
            from: { element: { type: layer } },
            allow: { to: { element: { types: [layer, ...allowedFrom(layer)] } } },
          })),
        },
      ],
    },
  },
];
