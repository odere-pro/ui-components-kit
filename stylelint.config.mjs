export default {
  extends: ['stylelint-config-standard'],
  ignoreFiles: [
    '**/node_modules/**',
    '**/dist/**',
    '**/.astro/**',
    '**/storybook-static/**',
    'tmp/**',
    '.claude/evals/**',
    'out/**',
    'plugins/**',
    '.venv/**',
  ],
};
