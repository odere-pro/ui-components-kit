.PHONY: skill.lint skill.evals

test.gates: skill.lint

check-all: skill.lint

EVAL_RUNS ?= 3
EVAL_ARGS ?=
PARAMS_skill.evals := EVAL_RUNS EVAL_ARGS

skill.lint: ## Check each skill and agent against the skill standard
	node scripts/skill-check.mjs

skill.evals: ## Run the skill evals with a model
	node scripts/eval-plugin.mjs out/eval-plugin
	claude plugin eval out/eval-plugin --runs $(EVAL_RUNS) --ablation none --scaffold --trust-plugin --no-publish --allow-tools Bash Edit Write WebSearch WebFetch $(EVAL_ARGS)
