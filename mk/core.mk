.PHONY: test.coverage

test.coverage: ## Run the core tests with the coverage gate
	pnpm --filter @odere-pro/ui-components-kit-core exec vitest run --coverage

check-all: test.coverage
