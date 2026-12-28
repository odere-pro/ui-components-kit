import js from '@eslint/js';
import astro from 'eslint-plugin-astro';
import boundaries from 'eslint-plugin-boundaries';
import reactHooks from 'eslint-plugin-react-hooks';
import svelte from 'eslint-plugin-svelte';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));

const layers = ['tokens', 'css', 'core', 'markdown', 'testing', 'icons'];
const libraries = ['astro', 'svelte', 'react'];

const allowedFrom = (type) =>
  libraries.includes(type) ? [...layers, type] : layers.slice(0, layers.indexOf(type) + 1);

export default [
  {
    ignores: [
      '**/node_modules/**',
      '**/.venv/**',
      '**/dist/**',
      '**/.turbo/**',
      '**/.astro/**',
      '**/storybook-static/**',
      'tmp/**',
      '.claude/**',
      '**/out/**',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended.map((config) => ({
    ...config,
    files: ['**/*.{ts,tsx,mts,astro,svelte}'],
  })),
  ...astro.configs.recommended,
  ...svelte.configs.recommended,
  {
    files: ['**/*.svelte'],
    languageOptions: { globals: globals.browser, parserOptions: { parser: tseslint.parser } },
    rules: {
      'svelte/no-at-html-tags': 'off',
      'svelte/no-useless-mustaches': 'off',
      'prefer-const': 'off',
      'svelte/prefer-const': 'error',
    },
  },
  {
    files: ['**/*.svelte.ts'],
    languageOptions: { parserOptions: { parser: tseslint.parser } },
  },
  {
    ...reactHooks.configs.flat.recommended,
    files: ['packages/react/**/*.{ts,tsx}'],
  },
  {
    languageOptions: { globals: globals.node },
  },
  {
    files: ['fixtures/*/test/**/*.mjs'],
    languageOptions: { globals: globals.browser },
  },
  {
    files: ['packages/**/*.{js,mjs,ts,tsx,astro,svelte}', 'test-kit/**/*.ts'],
    plugins: { boundaries },
    settings: {
      'boundaries/root-path': root,
      'boundaries/elements': [
        { type: 'tokens', pattern: 'packages/tokens/**' },
        { type: 'css', pattern: 'packages/css/**' },
        { type: 'core', pattern: 'packages/core/**' },
        { type: 'markdown', pattern: 'packages/markdown/**' },
        { type: 'testing', pattern: 'test-kit/**' },
        { type: 'icons', pattern: 'packages/icons/**' },
        ...libraries.map((name) => ({ type: name, pattern: `packages/${name}/**` })),
      ],
    },
    rules: {
      'boundaries/dependencies': [
        'error',
        {
          default: 'disallow',
          policies: [...layers, ...libraries].map((layer) => ({
            from: { element: { type: layer } },
            allow: { to: { element: { types: allowedFrom(layer) } } },
          })),
        },
      ],
    },
  },
];
