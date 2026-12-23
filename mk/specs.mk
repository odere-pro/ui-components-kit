.PHONY: spec.all spec.changed

PARAMS_spec.changed := BASE

test.gates: spec.changed

check-all: spec.all

spec.all: ## Check each spec, then the token paths and the props
	node scripts/spec-check.mjs --all
	node scripts/spec-check.mjs --tokens
	node scripts/spec-check.mjs --props

spec.changed: ## Check the changed specs only
	node scripts/spec-check.mjs --changed $(BASE_OPT)
