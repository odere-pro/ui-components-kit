.PHONY: docs.readme docs.standards docs.guides docs.guides-check docs.vocab docs.vocab-all docs.vocab-keep

PARAMS_docs.vocab := BASE

docs.all: docs.standards docs.guides-check

test.gates: docs.vocab

check-all: docs.vocab-all

docs.standards: ## Check the standards register
	node scripts/standards-check.mjs

docs.readme: ## Write the component list in the README of each library again
	node scripts/readme-components.mjs

docs.guides: ## Write the guide of each component folder again
	node scripts/component-guides.mjs

docs.guides-check: ## Fail when the guide of a component folder is old
	node scripts/component-guides.mjs --check

docs.vocab: ## Check the vocabulary on the changed lines
	node scripts/vocab-check.mjs $(BASE_OPT)

docs.vocab-all: ## Check the vocabulary on each line
	node scripts/vocab-check.mjs --all

docs.vocab-keep: ## Write the STE keep list in devkit.toml again
	node scripts/vocab-check.mjs --write-keep
