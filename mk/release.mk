.PHONY: fixture-check fixture-affected

check: fixture-affected

check-all: fixture-check

fixture-check:
	node scripts/fixture-check.mjs

fixture-affected:
	node scripts/fixture-check.mjs --if-changed

.PHONY: release-dry-run

release-dry-run:
	node scripts/release-dry-run.mjs
