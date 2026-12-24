.PHONY: dev.hooks dev.storybook

dev.hooks: ## Point git at the hooks in .githooks
	git config core.hooksPath .githooks
	@if git config --worktree --get core.hooksPath >/dev/null 2>&1; then git config --worktree core.hooksPath .githooks; fi
	@echo "git hooks: .githooks (pre-commit, commit-msg, pre-push)"

PARAMS_dev.storybook := LIBRARY

dev.storybook: ## Start the Storybook of each library: Astro on port 6006, Svelte on port 6007
	pnpm --parallel $(SHARD_FILTER) run storybook
