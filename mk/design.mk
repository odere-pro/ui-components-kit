.PHONY: design-check design-check-all design-refs design-refs-check

docs-check: design-refs-check

check: design-check

check-all: design-check-all

design-check:
	node scripts/design-check.mjs

design-check-all:
	node scripts/design-check.mjs --all

design-refs:
	node scripts/design-refs.mjs --write

design-refs-check:
	node scripts/design-refs.mjs
