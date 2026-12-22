.PHONY: dev.install test.affected check-all test.speed test.visual test.visual-update pkg.pack pkg.size dev.ci-lint

SIZE_BUDGET_BYTES ?= 2048
PARAMS_pkg.size := SIZE_BUDGET_BYTES

dev.install: ## Install the workspace from the lock file
	pnpm install --frozen-lockfile

check: test.affected

test.affected: ## Run lint, typecheck and test of the affected packages only
	pnpm exec turbo run lint typecheck test --affected

check-all: docs.all redline.all
	node --test 'scripts/*.test.mjs'
	pnpm exec turbo run lint typecheck test
	pnpm run lint

test.speed: ## Prove a full turbo cache hit on a second run
	node scripts/speed-check.mjs

test.visual: ## Compare each story with its baseline image in a Linux container (needs Docker)
	pnpm exec turbo run visual

test.visual-update: ## Write the baseline images again in the same Linux container (needs Docker)
	pnpm --recursive --workspace-concurrency=1 run visual:update

pkg.pack: ## Run publint and attw on the packed form of each package
	pnpm exec turbo run pack-check

pkg.size: ## Check the size budget of each package
	pnpm exec turbo run build
	SIZE_BUDGET_BYTES=$(SIZE_BUDGET_BYTES) pnpm exec size-limit

dev.ci-lint: ## Lint the workflow files with actionlint
	node scripts/ci-lint.mjs
