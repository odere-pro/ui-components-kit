export default {
  extends: ['stylelint-config-standard'],
  rules: {
    'property-no-vendor-prefix': [true, { ignoreProperties: ['-webkit-box-decoration-break'] }],
  },
  ignoreFiles: [
    '**/node_modules/**',
    '**/dist/**',
    '**/.astro/**',
    '**/storybook-static/**',
    'tmp/**',
    '.claude/evals/**',
    '**/out/**',
  ],
};
