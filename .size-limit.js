const override = Number(process.env.SIZE_BUDGET_BYTES);

const entries = { svelte: 'dist/src/index.js' };

const code = (name, bytes, use = '*', label = 'each export') => ({
  name: `@odere-pro/ui-components-kit-${name}: ${label}`,
  path: `packages/${name}/${entries[name] ?? 'dist/index.js'}`,
  import: use,
  bytes,
});

const files = (name, label, path, bytes, options = {}) => ({
  name: `@odere-pro/ui-components-kit-${name}: ${label}`,
  path,
  disablePlugins: ['@size-limit/esbuild'],
  bytes,
  ...options,
});

const budgets = [
  code('tokens', 200),
  files('tokens', 'default theme', 'packages/tokens/dist/tokens.css', 1500),
  files('tokens', 'classic theme', 'packages/tokens/dist/classic.css', 1550),
  code('css', 200),
  files('css', 'theme styles', 'packages/css/styles/{*,theme/*}.css', 1350),
  files('css', 'component styles', 'packages/css/styles/{components,shared}/*.css', 36200),
  files('css', 'fonts', 'packages/css/fonts/**/*.woff2', 110000, { brotli: false }),
  code('core', 41300),
  code('icons', 13700),
  code('icons', 400, '{ copy16 }', '1 icon'),
  code('markdown', 27500),
  code('astro', 250),
  files('astro', 'components', 'packages/astro/src/{components/*,form,list}/*.astro', 42000),
  files('astro', 'facts for agents', 'packages/astro/dist/facts/**/*', 87000),
  files('astro', 'Markdown drawing', 'packages/astro/src/markdown/*.{astro,ts}', 3650),
  code('svelte', 250),
  files(
    'svelte',
    'components',
    'packages/svelte/dist/src/{components/*,form,list}/*.svelte',
    50900,
  ),
  files('svelte', 'facts for agents', 'packages/svelte/dist/facts/**/*', 87400),
  files('svelte', 'Markdown drawing', 'packages/svelte/dist/src/markdown/*.{svelte,js}', 3900),
  code('react', 250),
  files('react', 'components', 'packages/react/dist/{components/*,form,frame,list}/*.js', 51500),
  files('react', 'facts for agents', 'packages/react/dist/facts/**/*', 93500),
  files('react', 'Markdown drawing', 'packages/react/dist/markdown/*.js', 5100),
];

export default budgets.map(({ bytes, ...entry }) => ({
  ...entry,
  limit: `${override || bytes} B`,
}));
