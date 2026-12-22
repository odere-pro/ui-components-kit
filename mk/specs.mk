.PHONY: spec-check spec-check-changed

check: spec-check-changed

check-all: spec-check

spec-check:
	node scripts/spec-check.mjs --all
	node scripts/spec-check.mjs --tokens
	node scripts/spec-check.mjs --props

spec-check-changed:
	@files=$$( (git diff --name-only --diff-filter=d HEAD -- 'specs/*.md'; git ls-files --others --exclude-standard -- 'specs/*.md') | grep -vE '^specs/(README|_template)\.md$$' | sort -u ); \
	if [ -n "$$files" ]; then node scripts/spec-check.mjs $$files; else echo 'spec-check: no changed spec'; fi
