.DEFAULT_GOAL := help
SHELL := /bin/sh

include mk/help.mk
-include $(filter-out mk/help.mk,$(wildcard mk/*.mk))
