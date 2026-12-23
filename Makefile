.DEFAULT_GOAL := help
SHELL := /bin/bash
UV := uv run
DEVKIT ?= $(CURDIR)/../agentic-dev-kit
PLUGIN_SRC := $(CURDIR)/plugins/astro-kit/src:$(CURDIR)/plugins/design-principles/src:$(CURDIR)/plugins/storybook-kit/src
KIT := PYTHONPATH=$(PLUGIN_SRC):$(DEVKIT)/plugins/house-rules/src:$(DEVKIT)/plugins/pii-guard/src $(UV) python -m
COV_MIN ?= 85
COV_FILE_MIN ?= 80
TEST_WORKERS ?= 4

.PHONY: help setup kit fmt lint type test coverage-files lint-kit lint-sources skills-lint skill-new skill-standard pii-scan secrets validate check eval-plugin tag

help: ## List targets
	@grep -E '^[a-zA-Z_-]+:.*?## ' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  %-14s %s\n", $$1, $$2}'

setup: ## Install the test tools with uv
	uv sync

kit:
	@test -d $(DEVKIT)/plugins/house-rules/src || { echo "kit: clone odere-pro/agentic-dev-kit next to this repo, or set DEVKIT=<path>"; exit 1; }

fmt: ## Format and safe lint fixes
	$(UV) ruff format .
	$(UV) ruff check --fix .

lint: ## ruff check and format check
	$(UV) ruff check .
	$(UV) ruff format --check .

type: ## mypy strict
	$(UV) mypy

test: ## Offline tests with a coverage gate; no sockets
	@env -u ANTHROPIC_API_KEY -u CLAUDE_PROJECT_DIR -u PYTHONDONTWRITEBYTECODE \
	  $(UV) pytest -n $(TEST_WORKERS) --disable-socket --allow-unix-socket \
	  --cov --cov-report=term --cov-fail-under=$(COV_MIN) -q

coverage-files: kit ## Each plugin module has COV_FILE_MIN coverage; reads the data of the last make test
	@mkdir -p out
	$(UV) coverage json -q -o out/coverage.json
	$(KIT) devkit_lints.coverage_files out/coverage.json --min $(COV_FILE_MIN)

lint-kit: kit ## The lints of house-rules: code, structure, size, tests, links, drift, style, imports, front matter
	@for m in lint_code lint_structure lint_size lint_tests lint_links lint_drift lint_style lint_general lint_imports; do \
	  $(KIT) devkit_lints.$$m || exit 1; done
	$(KIT) devkit_context check

lint-sources: ## Each Storybook fact and each design principle has a source
	@PYTHONPATH=$(PLUGIN_SRC) $(UV) python -m devkit_storybook.sources
	@PYTHONPATH=$(PLUGIN_SRC) $(UV) python -m ui_principles.sources

skills-lint: kit ## Skills and eval cases are consistent and at the skill standard
	$(KIT) devkit_lints.skill_lint
	$(KIT) devkit_lints.skill_standard

skill-new: kit ## Make a skill at the skill standard: make skill-new SPEC=<spec.toml> [ARGS=--dry-run]
	$(if $(SPEC),,$(error skill-new: give SPEC=<spec.toml>))
	$(KIT) devkit_lints.skill_new --spec $(SPEC) $(ARGS)

skill-standard: kit ## Report each skill that is not at the skill standard: make skill-standard [SKILL=<plugin:name>]
	$(KIT) devkit_lints.skill_standard $(if $(SKILL),--skill $(SKILL),)

pii-scan: kit ## PII-shaped strings outside synthetic data (counts only)
	$(KIT) devkit_privacy.scan

secrets: ## gitleaks over the working tree
	@command -v gitleaks >/dev/null || { echo "secrets: gitleaks not installed, skipped"; exit 0; }; \
	gitleaks dir . --no-banner --redact

validate: ## claude plugin validate on the marketplace and on each plugin
	@command -v claude >/dev/null || { echo "validate: claude CLI missing"; exit 1; }
	claude plugin validate .
	@for p in plugins/*/; do claude plugin validate "$$p" || exit 1; done

check: lint lint-kit lint-sources type test coverage-files skills-lint pii-scan secrets validate ## The gate before every commit

EVAL_OUT = out/evals/$(PLUGIN)

eval-plugin: kit ## Opt-in, uses tokens: make eval-plugin PLUGIN=astro-kit [TAG=trigger] [RUNS=1] [CASE=<glob>] [SCAFFOLD=1]
	@mkdir -p $(EVAL_OUT)
	@copy=$$($(KIT) devkit_lints.eval_copy plugins/$(PLUGIN) out/eval-plugins/$(PLUGIN)) || exit 2; \
	  claude plugin eval "$$copy" --tag $${TAG:-trigger} --runs $${RUNS:-1} --ablation none \
	  --concurrency 4 --max-cost-usd $${MAX_USD:-5} --no-publish --trust-plugin \
	  $(if $(CASE),--case $(CASE)) $(if $(SCAFFOLD),--scaffold --allow-tools Bash Edit Write) \
	  --output-dir $(EVAL_OUT) --json $(EVAL_OUT)/result.json

tag: ## Tag each plugin at its manifest version, as <plugin>--v<version>
	@for p in plugins/*/; do n=$$(basename $$p); \
	v=$$($(UV) python -c "import json,sys;print(json.load(open(sys.argv[1]))['version'])" "$$p.claude-plugin/plugin.json"); \
	git tag -m "$$n $$v" "$$n--v$$v" && echo "tagged $$n--v$$v"; done
