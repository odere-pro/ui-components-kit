.PHONY: check test.gates test.scripts docs.all docs.links

check: test.gates test.lint test.affected pkg.fixture-changed

test.gates: test.scripts docs.all redline.all ## Run each check of make check that needs no affected package

test.scripts: ## Run the tests of the scripts
	node --test 'scripts/*.test.mjs'

docs.all: docs.links ## Run each document check: links, standards and the design rule book

docs.links: ## Check that the target and the anchor of each Markdown link exist
	node scripts/link-check.mjs $$(git ls-files '*.md' ':!:.claude/evals/**')
