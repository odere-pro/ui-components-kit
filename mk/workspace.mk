.PHONY: install affected check-all speed-check pack-check size-check ci-lint

install:
	pnpm install --frozen-lockfile

check: affected

affected:
	pnpm exec turbo run lint typecheck test --affected

check-all: docs-check redlines
	node --test 'scripts/*.test.mjs'
	pnpm exec turbo run lint typecheck test
	pnpm run lint

speed-check:
	node scripts/speed-check.mjs

pack-check:
	pnpm exec turbo run pack-check

size-check:
	pnpm exec turbo run build
	pnpm exec size-limit

ci-lint:
	node scripts/ci-lint.mjs
