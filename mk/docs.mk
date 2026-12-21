.PHONY: standards-check vocab-check vocab-check-all vocab-keep

docs-check: standards-check

check: vocab-check

check-all: vocab-check-all

standards-check:
	node scripts/standards-check.mjs

vocab-check:
	node scripts/vocab-check.mjs

vocab-check-all:
	node scripts/vocab-check.mjs --all

vocab-keep:
	node scripts/vocab-check.mjs --write-keep
