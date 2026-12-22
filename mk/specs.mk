.PHONY: spec.all spec.changed

check: spec.changed

check-all: spec.all

spec.all: ## Check each spec, then the token paths and the props
	node scripts/spec-check.mjs --all
	node scripts/spec-check.mjs --tokens
	node scripts/spec-check.mjs --props

spec.changed: ## Check the changed specs only
	@files=$$( (git diff --name-only --diff-filter=d HEAD -- 'specs/*.md'; git ls-files --others --exclude-standard -- 'specs/*.md') | grep -vE '^specs/(README|_template)\.md$$' | sort -u ); \
	if [ -n "$$files" ]; then node scripts/spec-check.mjs $$files; else echo 'spec-check: no changed spec'; fi
