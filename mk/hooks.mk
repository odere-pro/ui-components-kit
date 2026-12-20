.PHONY: hooks

hooks:
	git config core.hooksPath .githooks
	@echo "git hooks: .githooks (pre-commit, commit-msg, pre-push)"
