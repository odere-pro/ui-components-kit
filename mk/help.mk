GROUPS := dev test redline docs design spec token skill pkg plugin
RESERVED := help check check-all

TITLE_dev := Set up the workspace
CMDS_dev := install hooks ci-lint storybook
DEFAULT_dev := install

TITLE_test := Run the package checks
CMDS_test := affected gates scripts lint speed coverage faults measure visual visual-update visual-changed guide
DEFAULT_test := affected

TITLE_redline := Run the red lines
CMDS_redline := all secrets source licences release
DEFAULT_redline := all

TITLE_docs := Check the documents
CMDS_docs := all links standards vocab vocab-all vocab-keep
DEFAULT_docs := all

TITLE_design := Check the design rules
CMDS_design := changed all refs refs-check
DEFAULT_design := changed

TITLE_spec := Check the specs
CMDS_spec := changed all
DEFAULT_spec := changed

TITLE_token := Check the tokens
CMDS_token := figma lint lint-all test
DEFAULT_token := lint

TITLE_skill := Check the skills and the agents
CMDS_skill := lint evals
DEFAULT_skill := lint

TITLE_pkg := Check the packages before a release
CMDS_pkg := pack size fixture fixture-changed fixture-webkit dry-run
DEFAULT_pkg := pack

TITLE_plugin := Check the Claude Code plugins
CMDS_plugin := all changed setup fmt lint lints sources type test coverage skills standard new pii secrets validate evals tag
DEFAULT_plugin := all

ABOUT_BASE := the git ref to compare with, from TURBO_SCM_BASE in CI (empty: the script finds the base)
ABOUT_TASKS := the turbo tasks to run on the affected packages
ABOUT_FAULTS := the faults to run, by id or by layer, with commas (empty: each fault that needs no Docker)
ABOUT_GUIDE := the path of the HTML page of the design guide
ABOUT_SECTION := 1 section of the guide, such as colour (empty: each section)
ABOUT_EVAL_RUNS := the runs of each eval case
ABOUT_EVAL_ARGS := more options for claude plugin eval
ABOUT_DEVKIT := the folder of a clone of odere-pro/agentic-dev-kit, which holds the lints
ABOUT_SPEC := the file that describes a new skill
ABOUT_PLUGIN := the plugin to run the evals of, such as astro-kit
ABOUT_TAG := the eval cases to run: trigger or behaviour
ABOUT_RUNS := the runs of each eval case of a plugin
ABOUT_CASE := a glob for the names of the eval cases (empty: each case)
ABOUT_SCAFFOLD := 1 runs the scaffold of each case and allows Bash, Edit and Write
ABOUT_MAX_USD := the run stops at this cost
ABOUT_SIZE_BUDGET_BYTES := the size budget of each package, in bytes

help_line = grep -hE "^$(1)\.$(2):[^=]*\#\# " $(MAKEFILE_LIST) | sed 's/^[^\#]*\#\# //'
param_lines = printf '\n%s\n' 'Parameters (the value now, then what it sets):'; \
  $(foreach p,$(1),printf '  %-26s %s\n' '$(p)=$($(p))' '$(ABOUT_$(p))';)
group_params = $(sort $(foreach c,$(CMDS_$(1)),$(PARAMS_$(1).$(c))))
group_help = printf '%s\n' 'Usage: make $(1) [command] [PARAMETER=value ...]' \
  '       make $(1)                   runs the default command, $(DEFAULT_$(1))' \
  '       make $(1) <command> help    one command: its parameters and what it runs' \
  '' '$(TITLE_$(1)) (* marks the default):'; \
  for c in $(CMDS_$(1)); do mark=' '; [ "$$c" = '$(DEFAULT_$(1))' ] && mark='*'; \
  printf '  %s %-16s %s\n' "$$mark" "$$c" "$$($(call help_line,$(1),$$c))"; done; \
  $(if $(call group_params,$(1)),$(call param_lines,$(call group_params,$(1)))) \
  printf '\n%s\n' 'Examples:'; printf '  %s\n' 'make $(1)' 'make $(1) $(lastword $(CMDS_$(1))) help'
command_help = printf '%s\n\n  %s\n' 'Usage: make $(1) $(2) [PARAMETER=value ...]' "$$($(call help_line,$(1),$(2)))"; \
  $(if $(PARAMS_$(1).$(2)),$(call param_lines,$(PARAMS_$(1).$(2)))) \
  printf '\n%s\n' 'Runs:'; $(MAKE) -n --no-print-directory $(1).$(2) | sed 's/^/  /'

FIRST := $(firstword $(MAKECMDGOALS))

ifneq ($(filter $(FIRST),$(GROUPS)),)
COMMAND := $(or $(word 2,$(MAKECMDGOALS)),$(DEFAULT_$(FIRST)))
THIRD := $(word 3,$(MAKECMDGOALS))
REST := $(wordlist 2,$(words $(MAKECMDGOALS)),$(MAKECMDGOALS))
BASE_GOAL := $(if $(filter help,$(COMMAND)),$(FIRST).help,$(if $(filter $(COMMAND),$(CMDS_$(FIRST))),$(FIRST).$(COMMAND)))
HELP_GOAL := $(if $(and $(filter help,$(THIRD)),$(filter-out help,$(COMMAND)),$(BASE_GOAL)),$(BASE_GOAL).help)
GOAL := $(if $(word 4,$(MAKECMDGOALS)),,$(if $(THIRD),$(HELP_GOAL),$(BASE_GOAL)))

.PHONY: $(FIRST) $(filter-out $(RESERVED),$(REST)) help
ifneq ($(GOAL),)
$(FIRST): $(GOAL) ; @:
else
$(FIRST):
	@echo "make $(FIRST): no command '$(REST)'; see make $(FIRST) help"; exit 2
endif

$(filter-out check check-all,$(REST)): ; @:
else
.PHONY: help
help: ## List the groups and their commands
	@printf '%s\n' 'Usage: make <group> [command] [PARAMETER=value ...]' \
	  '       make <group>                 runs the default command of the group' \
	  '       make <group> help            the commands of one group' \
	  '       make <group> <command> help  one command: its parameters and what it runs' \
	  '       make check                   the gate before each commit' \
	  '       make check-all               each check on each package' '' 'Groups [default command]:'
	@$(foreach g,$(GROUPS),printf '  %-8s %-38s %-18s %s\n' '$(g)' '$(TITLE_$(g))' '[$(DEFAULT_$(g))]' '$(CMDS_$(g))';)
	@printf '\n%s\n' 'Start with: make dev, then make check.'
endif

define GROUP_HELP_RULE
.PHONY: $(1).help
$(1).help:
	@$$(call group_help,$(1))
endef
$(foreach g,$(GROUPS),$(eval $(call GROUP_HELP_RULE,$(g))))

define COMMAND_HELP_RULE
.PHONY: $(1).$(2).help
$(1).$(2).help:
	@$$(call command_help,$(1),$(2))
endef
$(foreach g,$(GROUPS),$(foreach c,$(CMDS_$(g)),$(eval $(call COMMAND_HELP_RULE,$(g),$(c)))))

Makefile mk/%.mk: ;

.DEFAULT:
	@echo "make: no target '$@'. Commands are in groups: make help"; exit 2
