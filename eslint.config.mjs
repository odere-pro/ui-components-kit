import js from '@eslint/js';
import boundaries from 'eslint-plugin-boundaries';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));

const layers = ['tokens', 'css', 'core', 'library'];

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
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended.map((config) => ({ ...config, files: ['**/*.{ts,tsx,mts}'] })),
  {
    languageOptions: { globals: globals.node },
  },
  {
    files: ['packages/**/*.{js,mjs,ts,tsx}'],
    plugins: { boundaries },
    settings: {
      'boundaries/root-path': root,
      'boundaries/elements': [
        { type: 'tokens', pattern: 'packages/tokens/**' },
        { type: 'css', pattern: 'packages/css/**' },
        { type: 'core', pattern: 'packages/core/**' },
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
