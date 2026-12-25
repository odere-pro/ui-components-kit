.PHONY: token.figma token.lint token.lint-all token.test

PARAMS_token.lint := BASE

test.gates: token.figma token.lint token.test

token.figma: ## Check that tokens.json keeps the DTCG and Tokens Studio form
	node scripts/figma-check.mjs

token.lint: ## Check that each var(--ui-*) on a changed line names a token
	node scripts/token-lint.mjs $(BASE_OPT)

token.lint-all: ## Check that each var(--ui-*) on each line names a token
	node scripts/token-lint.mjs --all

token.test: ## Build packages/tokens/dist/tokens.css and run each test of the package
	pnpm --filter @odere-pro/ui-components-kit-tokens run build
	pnpm --filter @odere-pro/ui-components-kit-tokens exec vitest run
