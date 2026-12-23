.PHONY: redline.secrets redline.source redline.licences redline.release redline.all

redline.secrets: ## RL-1: no tracked file holds a secret
	node scripts/redline-secrets.mjs

redline.source: ## RL-2: no tracked file and no commit names the import source
	node scripts/redline-source.mjs

redline.licences: ## RL-3: each third-party asset has an open licence and a register row
	node scripts/redline-licences.mjs

redline.release: ## RL-4: no agent publishes a package or pushes a tag
	node scripts/redline-release.mjs

redline.all: redline.secrets redline.source redline.licences redline.release ## Run each red line
