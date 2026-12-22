.PHONY: core-coverage

core-coverage:
	pnpm --filter @odere-pro/core exec vitest run --coverage

check-all: core-coverage
