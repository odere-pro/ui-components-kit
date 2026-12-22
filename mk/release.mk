.PHONY: pkg.fixture pkg.fixture-changed pkg.fixture-webkit pkg.dry-run

check-all: pkg.fixture pkg.size

SIZE_BUDGET_BYTES ?=

pkg.fixture: ## Pack each package, build the fixture app from the tarballs and test it in Chromium
	node scripts/fixture-check.mjs

pkg.fixture-changed: ## Run pkg fixture only when a package changed
	node scripts/fixture-check.mjs --if-changed

pkg.fixture-webkit: ## Run pkg fixture with the browser tests in WebKit, the engine of Safari
	FIXTURE_BROWSERS=webkit node scripts/fixture-check.mjs

pkg.dry-run: ## Run the steps of the release dry run in a temp copy; it publishes nothing
	node scripts/release-dry-run.mjs
