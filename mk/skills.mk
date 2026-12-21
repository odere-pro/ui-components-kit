.PHONY: skill-check skill-evals

check: skill-check

check-all: skill-check

EVAL_RUNS ?= 3

skill-check:
	node scripts/skill-check.mjs

skill-evals:
	node scripts/eval-plugin.mjs out/eval-plugin
	claude plugin eval out/eval-plugin --runs $(EVAL_RUNS) --ablation none --scaffold --trust-plugin --no-publish --allow-tools Bash Edit Write WebSearch WebFetch $(EVAL_ARGS)
