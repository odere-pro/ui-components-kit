.PHONY: dev.hooks dev.storybook dev.compare

dev.hooks: ## Point git at the hooks in .githooks
	git config core.hooksPath .githooks
	@if git config --worktree --get core.hooksPath >/dev/null 2>&1; then git config --worktree core.hooksPath .githooks; fi
	@echo "git hooks: .githooks (pre-commit, commit-msg, pre-push)"

PARAMS_dev.storybook := LIBRARY

dev.storybook: ## Start the Storybook of each library: Astro on port 6006, Svelte on port 6007, React on port 6008 with LIBRARY=react
	pnpm --parallel $(SHARD_FILTER) run storybook

dev.compare: ## Build the Storybook of each library and show them side by side on port 6010
	pnpm exec turbo run build-storybook
	pnpm --filter=@odere-pro/ui-components-kit-compare run start
