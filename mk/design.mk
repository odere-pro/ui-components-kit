.PHONY: design.changed design.all design.refs design.refs-check

BASE ?= $(TURBO_SCM_BASE)
BASE_OPT = $(if $(BASE),--base "$(BASE)")
PARAMS_design.changed := BASE

docs.all: design.refs-check

test.gates: design.changed

check-all: design.all

design.changed: ## Check the changed lines of the style files against the design rules
	node scripts/design-check.mjs $(BASE_OPT)

design.all: ## Check each style file against the design rules
	node scripts/design-check.mjs --all

design.refs: ## Write the rule book of the drift skill again
	node scripts/design-refs.mjs --write

design.refs-check: ## Fail when the rule book of the drift skill is old
	node scripts/design-refs.mjs
