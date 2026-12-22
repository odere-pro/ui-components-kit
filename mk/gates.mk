.PHONY: check docs.all docs.links

check: docs.all redline.all
	node --test 'scripts/*.test.mjs'

docs.all: docs.links ## Run each document check: links, standards and the design rule book

docs.links: ## Check that each Markdown link resolves
	node scripts/link-check.mjs $$(git ls-files '*.md' ':!:.claude/evals/**')
