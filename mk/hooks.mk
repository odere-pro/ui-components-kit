.PHONY: dev.hooks dev.storybook

dev.hooks: ## Point git at the hooks in .githooks
	git config core.hooksPath .githooks
	@if git config --worktree --get core.hooksPath >/dev/null 2>&1; then git config --worktree core.hooksPath .githooks; fi
	@echo "git hooks: .githooks (pre-commit, commit-msg, pre-push)"

dev.storybook: ## Start the Astro Storybook
	pnpm --filter @odere-pro/astro run storybook
