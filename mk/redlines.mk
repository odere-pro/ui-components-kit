.PHONY: redline-secrets redline-source redline-licences redline-release redlines

redline-secrets:
	node scripts/redline-secrets.mjs

redline-source:
	node scripts/redline-source.mjs

redline-licences:
	node scripts/redline-licences.mjs

redline-release:
	node scripts/redline-release.mjs

redlines: redline-secrets redline-source redline-licences redline-release
