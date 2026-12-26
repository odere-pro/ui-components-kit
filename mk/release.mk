.PHONY: pkg.fixture pkg.fixture-changed pkg.fixture-webkit pkg.dry-run

check-all: pkg.fixture pkg.size

SIZE_BUDGET_BYTES ?=

FIXTURE_APP_astro := astro
FIXTURE_APP_svelte := sveltekit
FIXTURE_APP_react := react
WITH_APP = $(foreach name,$(LIBRARY_NAMES),$(if $(FIXTURE_APP_$(name)),$(name)))
no_app = $(if $(filter-out none,$(LIBRARY)),$(if $(FIXTURE_APP_$(LIBRARY)),,$(error $(LIBRARY) has no fixture app)))
fixture_check = $(no_app)$(foreach name,$(or $(filter $(WITH_APP),$(LIBRARY)),$(WITH_APP)),$(2)node scripts/fixture-check.mjs $(strip --app $(FIXTURE_APP_$(name)) $(1))$(newline))
PARAMS_pkg.fixture := LIBRARY
PARAMS_pkg.fixture-changed := LIBRARY
PARAMS_pkg.fixture-webkit := LIBRARY

define newline


endef

pkg.fixture: ## Pack each package, build the fixture app of each library from the tarballs and test it in Chromium
	$(call fixture_check)

pkg.fixture-changed: ## Run pkg fixture only when a package changed
	$(call fixture_check,--if-changed)

pkg.fixture-webkit: ## Run pkg fixture with the browser tests in WebKit, the engine of Safari
	$(call fixture_check,,FIXTURE_BROWSERS=webkit )

pkg.dry-run: ## Run the steps of the release dry run in a temp copy; it publishes nothing
	node scripts/release-dry-run.mjs
