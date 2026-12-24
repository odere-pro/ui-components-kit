PLUGIN_PARTS := plugin.lint plugin.lints plugin.sources plugin.type plugin.test plugin.coverage plugin.skills plugin.pii plugin.secrets plugin.validate

.PHONY: plugin.all plugin.changed plugin.setup plugin.kit plugin.fmt plugin.standard plugin.new plugin.evals plugin.facts plugin.tag $(PLUGIN_PARTS)

DEVKIT ?= $(shell dirname "$$(git rev-parse --path-format=absolute --git-common-dir)")/../agentic-dev-kit
PLUGIN_SRC := $(CURDIR)/plugins/astro-kit/src:$(CURDIR)/plugins/design-principles/src:$(CURDIR)/plugins/storybook-kit/src
PLUGIN_PY = PYTHONPATH=$(PLUGIN_SRC) uv run python -m
KIT_PY = PYTHONPATH=$(PLUGIN_SRC):$(DEVKIT)/plugins/house-rules/src:$(DEVKIT)/plugins/pii-guard/src uv run python -m
KIT_LINTS := lint_code lint_structure lint_size lint_tests lint_links lint_drift lint_style lint_general lint_imports
ASTRO_FACTS := packages/astro/dist/facts
KIT_FACTS := plugins/astro-kit/tests/fixtures/node_modules/@odere-pro/astro/dist/facts

SPEC ?=
PLUGIN ?= astro-kit
TAG ?= trigger
RUNS ?= 1
CASE ?=
SCAFFOLD ?=
MAX_USD ?= 5
PARAMS_plugin.all := DEVKIT
PARAMS_plugin.changed := BASE DEVKIT
PARAMS_plugin.new := SPEC DEVKIT
PARAMS_plugin.evals := PLUGIN TAG RUNS CASE SCAFFOLD MAX_USD

check: plugin.changed

check-all: plugin.all

plugin.all: $(PLUGIN_PARTS) ## Run each check of the plugins

plugin.changed: ## Run plugin all only when a plugin or its tools changed
	node scripts/plugins-changed.mjs

plugin.setup: ## Install the Python test tools with uv
	uv sync

plugin.kit:
	@test -d $(DEVKIT)/plugins/house-rules/src || { echo "plugin: clone odere-pro/agentic-dev-kit next to this repo, or set DEVKIT=<path>"; exit 1; }

plugin.fmt: ## Format the Python code and make the safe lint corrections
	uv run ruff format plugins tests
	uv run ruff check --fix plugins tests

plugin.lint: ## Run ruff on the Python code
	uv run ruff check plugins tests
	uv run ruff format --check plugins tests

plugin.lints: plugin.kit ## Run the lints of house-rules on the plugins and the root documents
	@for lint in $(KIT_LINTS); do $(KIT_PY) devkit_lints.$$lint || exit 1; done

plugin.sources: ## Check that each Storybook fact and each design principle has a source
	@$(PLUGIN_PY) devkit_storybook.sources
	@$(PLUGIN_PY) ui_principles.sources

plugin.type: ## Run mypy in the strict mode
	uv run mypy

plugin.test: ## Run the offline tests of the plugins with a coverage gate of 85%
	@env -u ANTHROPIC_API_KEY -u CLAUDE_PROJECT_DIR -u PYTHONDONTWRITEBYTECODE \
	  uv run pytest -n 4 --disable-socket --allow-unix-socket --cov --cov-report=term --cov-fail-under=85 -q

plugin.coverage: plugin.kit plugin.test ## Check that each plugin module has a coverage of 80% or more
	@mkdir -p out
	uv run coverage json -q -o out/coverage.json
	$(KIT_PY) devkit_lints.coverage_files out/coverage.json --min 80

plugin.skills: plugin.kit ## Check the skills and the eval cases against the skill standard
	$(KIT_PY) devkit_lints.skill_lint
	$(KIT_PY) devkit_lints.skill_standard

plugin.standard: plugin.kit ## Report each skill that is not at the skill standard
	$(KIT_PY) devkit_lints.skill_standard

plugin.new: plugin.kit ## Make a skill at the skill standard from SPEC
	@test -n "$(SPEC)" || { echo "make plugin new: give SPEC=<spec.toml>"; exit 1; }
	$(KIT_PY) devkit_lints.skill_new --spec $(SPEC)

plugin.pii: plugin.kit ## Count the personal data in the plugins, outside synthetic data
	$(KIT_PY) devkit_privacy.scan --root plugins

plugin.secrets: ## Run gitleaks on the plugins, when the machine has it
	@command -v gitleaks >/dev/null || { echo "plugin: gitleaks not installed, skipped"; exit 0; }; \
	gitleaks dir plugins --no-banner --redact

plugin.validate: ## Run claude plugin validate on the marketplace and on each plugin
	@command -v claude >/dev/null || { echo "plugin: claude CLI missing"; exit 1; }
	claude plugin validate .
	@for folder in plugins/*/; do claude plugin validate "$$folder" || exit 1; done

plugin.evals: plugin.kit ## Run the eval cases of PLUGIN with a model, or of 2 plugins with PLUGIN=joined; ask the owner first
	@mkdir -p out/evals/$(PLUGIN)
	@for folder in plugins/*/; do name=$$(basename $$folder); \
	  $(KIT_PY) devkit_lints.eval_copy plugins/$$name out/eval-plugins/$$name > /dev/null || exit 2; done
	@cp -R tests/evals out/eval-plugins/
	@claude plugin eval out/eval-plugins/$(filter-out joined,$(PLUGIN)) --tag $(if $(filter joined,$(PLUGIN)),joined,$(TAG)) --runs $(RUNS) --ablation none --concurrency 4 \
	  --max-cost-usd $(MAX_USD) --no-publish --trust-plugin $(if $(CASE),--case $(CASE)) \
	  $(if $(SCAFFOLD),--scaffold --allow-tools Bash Edit Write) \
	  --output-dir out/evals/$(PLUGIN) --json out/evals/$(PLUGIN)/result.json

plugin.facts: ## Copy the facts of the built packages/astro to the fixture of astro-kit
	@test -f $(ASTRO_FACTS)/index.md || { echo "plugin: build packages/astro first"; exit 1; }
	@rm -rf $(KIT_FACTS)
	@cp -R $(ASTRO_FACTS) $(KIT_FACTS)

plugin.tag: ## Tag each plugin at its version, as <plugin>--v<version>, on this machine only
	@for folder in plugins/*/; do name=$$(basename $$folder); \
	version=$$(node -p "JSON.parse(require('node:fs').readFileSync('$${folder}.claude-plugin/plugin.json', 'utf8')).version"); \
	git tag -m "$$name $$version" "$$name--v$$version" && echo "tagged $$name--v$$version"; done
