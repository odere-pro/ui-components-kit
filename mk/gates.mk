.PHONY: check docs-check

check: docs-check redlines
	node --test 'scripts/*.test.mjs'

docs-check:
	node scripts/link-check.mjs $$(git ls-files '*.md' ':!:.claude/evals/**')
