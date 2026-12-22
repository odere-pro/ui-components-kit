.PHONY: figma-check token-lint token-lint-all tokens-test

check: figma-check token-lint tokens-test

figma-check:
	node scripts/figma-check.mjs

token-lint:
	node scripts/token-lint.mjs

token-lint-all:
	node scripts/token-lint.mjs --all

tokens-test:
	pnpm --filter @odere-pro/tokens run build
	pnpm --filter @odere-pro/tokens exec vitest run src/build.test.ts
