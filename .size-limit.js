import { readdirSync } from 'node:fs';

const DEFAULT_BUDGET_BYTES = 2048;
const budget = Number(process.env.SIZE_BUDGET_BYTES) || DEFAULT_BUDGET_BYTES;
const packages = readdirSync(new URL('./packages', import.meta.url)).filter(
  (name) => !name.startsWith('.'),
);

export default packages.map((name) => ({
  name: `@odere-pro/${name}`,
  path: `packages/${name}/dist/index.js`,
  limit: `${budget} B`,
}));
