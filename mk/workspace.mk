.PHONY: dev.install test.affected test.lint check-all test.speed test.faults test.measure test.visual test.visual-update test.visual-changed test.guide pkg.pack pkg.size dev.ci-lint

TASKS ?= lint typecheck test
PARAMS_test.affected := TASKS
PARAMS_pkg.size := SIZE_BUDGET_BYTES
PARAMS_test.faults := FAULTS

GUIDE ?=
SECTION ?=
PARAMS_test.guide := GUIDE SECTION

dev.install: ## Install the workspace from the lock file
	pnpm install --frozen-lockfile

test.affected: ## Run lint, typecheck and test of the affected packages only
	pnpm exec turbo run $(TASKS) --affected

test.lint: ## Run ESLint, Stylelint and Prettier on the repo
	pnpm run lint

check-all: test.scripts docs.all redline.all test.lint
	pnpm exec turbo run lint typecheck test

test.speed: ## Prove a full turbo cache hit on a second run
	node scripts/speed-check.mjs

FAULTS ?=

test.faults: ## Put each known fault in a temp copy and check that a test catches it
	FAULTS="$(FAULTS)" node scripts/faults.mjs

test.measure: ## Measure each story of the static Storybook in Chromium
	pnpm exec turbo run measure

test.visual: ## Compare each story with its baseline image in a Linux container (needs Docker)
	pnpm exec turbo run visual

test.visual-update: ## Write the baseline images again in the same Linux container (needs Docker)
	pnpm --recursive --workspace-concurrency=1 run visual:update

test.visual-changed: ## List each baseline image that changed since the merge base, before and after
	node scripts/changed-images.mjs

test.guide: ## Compare the guide stories with the page of the design guide, 0 pixels tolerance (needs Docker and GUIDE)
	node packages/astro/visual/guide/run.ts '$(GUIDE)' '$(SECTION)'

pkg.pack: ## Run publint and attw on the packed form of each package
	pnpm exec turbo run pack-check

pkg.size: ## Check the size budget of each package
	pnpm exec turbo run build
	SIZE_BUDGET_BYTES=$(SIZE_BUDGET_BYTES) pnpm exec size-limit

dev.ci-lint: ## Lint the workflow files with actionlint
	node scripts/ci-lint.mjs
