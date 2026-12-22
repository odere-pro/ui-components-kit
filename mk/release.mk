.PHONY: pkg.fixture pkg.fixture-changed pkg.dry-run

check: pkg.fixture-changed

check-all: pkg.fixture pkg.size

SIZE_BUDGET_BYTES ?=

pkg.fixture: ## Pack each package and build the fixture app from the tarballs
	node scripts/fixture-check.mjs

pkg.fixture-changed: ## Run pkg fixture only when a package changed
	node scripts/fixture-check.mjs --if-changed

pkg.dry-run: ## Run the steps of the release dry run in a temp copy; it publishes nothing
	node scripts/release-dry-run.mjs
