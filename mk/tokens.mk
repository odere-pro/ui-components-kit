.PHONY: figma-check token-lint token-lint-all

check: figma-check token-lint

figma-check:
	node scripts/figma-check.mjs

token-lint:
	node scripts/token-lint.mjs

token-lint-all:
	node scripts/token-lint.mjs --all
