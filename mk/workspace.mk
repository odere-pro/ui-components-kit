.PHONY: dev.install test.affected test.lint test.all check-all test.speed test.faults test.measure test.visual test.visual-update test.visual-changed test.visual-parity test.pages-parity test.walk-parity pkg.pack pkg.size dev.ci-lint

TASKS ?= lint typecheck test
LIBRARIES := astro react svelte
LIBRARY ?=
ifneq ($(filter-out $(LIBRARIES) none,$(LIBRARY)),)
$(error LIBRARY is $(LIBRARY), but it can be $(LIBRARIES) or none)
endif
EACH_LIBRARY = $(LIBRARIES:%=--filter=@odere-pro/ui-components-kit-%)
NO_LIBRARY = $(LIBRARIES:%=--filter='!@odere-pro/ui-components-kit-%')
ONE_LIBRARY = $(if $(LIBRARY),$(if $(filter none,$(LIBRARY)),$(NO_LIBRARY),--filter=@odere-pro/ui-components-kit-$(LIBRARY)))
IMAGES_OF = $(if $(filter react,$(LIBRARY)),--filter=@odere-pro/ui-components-kit-parity,$(ONE_LIBRARY))
SHARD_FILTER = $(if $(LIBRARY),$(ONE_LIBRARY),$(EACH_LIBRARY))
PARAMS_test.affected := TASKS LIBRARY SHARD
PARAMS_test.measure := LIBRARY
PARAMS_test.visual := LIBRARY
PARAMS_test.visual-update := LIBRARY
PARAMS_pkg.size := SIZE_BUDGET_BYTES
PARAMS_test.faults := FAULTS

dev.install: ## Install the workspace from the lock file
	pnpm install --frozen-lockfile

test.affected: ## Run lint, typecheck and test of the affected packages only
	pnpm exec turbo run $(strip $(TASKS) --affected $(if $(SHARD),$(SHARD_FILTER) -- --shard=$(SHARD),$(ONE_LIBRARY)))
	$(if $(LIBRARY),,$(if $(filter 1/%,$(SHARD)),pnpm exec turbo run $(TASKS) --affected $(NO_LIBRARY)))

test.lint: ## Run ESLint, Stylelint and Prettier on the repo
	pnpm run lint

test.all: test.scripts docs.all redline.all test.lint ## Run each check of make check-all but the fixture apps
	pnpm exec turbo run lint typecheck test

test.speed: ## Prove a full turbo cache hit on a second run
	node scripts/speed-check.mjs

FAULTS ?=

test.faults: ## Put each known fault in a temp copy and check that a test catches it
	FAULTS="$(FAULTS)" node scripts/faults.mjs

test.measure: ## Measure each story of the static Storybook in Chromium
	pnpm exec turbo run $(strip measure $(ONE_LIBRARY))

test.visual: ## Compare each story with its baseline image in a Linux container (needs Docker)
	pnpm exec turbo run $(strip visual $(IMAGES_OF))

test.visual-update: ## Write the baseline images again in the same Linux container (needs Docker)
	pnpm $(strip --recursive --workspace-concurrency=1 $(IMAGES_OF)) run visual:update

test.visual-changed: ## List each baseline image that changed since the merge base, before and after
	node scripts/changed-images.mjs

test.visual-parity: ## Compare the baseline images of the Astro and the Svelte library
	pnpm --filter=@odere-pro/ui-components-kit-parity exec node src/images/run.ts

test.pages-parity: ## Compare the page and the accessibility tree of each React story with Astro in Chromium
	pnpm exec turbo run build-storybook --filter=@odere-pro/ui-components-kit-astro --filter=@odere-pro/ui-components-kit-react
	pnpm --filter=@odere-pro/ui-components-kit-parity exec node src/pages/run.ts

test.walk-parity: ## Walk each story of the 3 libraries with the keyboard and the mouse, and compare each step
	pnpm exec turbo run build-storybook --filter=@odere-pro/ui-components-kit-astro --filter=@odere-pro/ui-components-kit-svelte --filter=@odere-pro/ui-components-kit-react
	pnpm --filter=@odere-pro/ui-components-kit-parity exec node src/walk/run.ts $(STORY)

pkg.pack: ## Run publint and attw on the packed form of each package
	pnpm exec turbo run pack-check

pkg.size: ## Check the size budget of each package
	pnpm exec turbo run build
	SIZE_BUDGET_BYTES=$(SIZE_BUDGET_BYTES) pnpm exec size-limit

dev.ci-lint: ## Lint the workflow files with actionlint
	node scripts/ci-lint.mjs
