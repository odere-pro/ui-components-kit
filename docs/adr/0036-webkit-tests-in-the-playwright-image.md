---
description: "Decision record: CI runs the WebKit tests of the fixture apps in the pinned container image of Playwright, so no job downloads the system packages of WebKit with apt."
tags: [adr, ci, fixtures]
timestamp: 2026-12-30T20:30:00Z
---

# ADR 0036: Run the WebKit tests in the image of Playwright

Bottom line: in CI, `scripts/fixture-browser.mjs` runs the WebKit tests of a fixture app in the container image of Playwright. The image holds WebKit and its system packages, so the job needs no Ubuntu package server.

## Status

Accepted on 2026-12-30.

## Context

- WebKit on Linux needs 187 system packages (140 megabytes (MB)). `playwright install --with-deps` got them with apt in each run.
- The download usually takes 4 s. On 2026-12-30 it took 14 min 7 s in the CI run 52795325007, at 165 kB/s. GitHub cancelled the job at its limit of 20 minutes, with 274 tests passed and 0 failed.
- The nightly run calls the same script, so it had the same fault.

## Options

| Option | What it means | Cost |
|---|---|---|
| A | Keep the apt packages in the cache of GitHub Actions | A cache miss downloads from the same server. The caches of the repo already hold 11 GB, and the default limit is 10 GB, so GitHub can remove the entry |
| B | Run the whole job in the image | The image has no `make`, and each step of the job uses it |
| C (chosen) | Run only the browser tests in the image | The job downloads the image from the registry of Microsoft: 1.06 GB, more than the packages |
| D | Give the install a time limit and 1 more try | The second try uses the same slow server |
| E | Set a higher limit for the job | The job waits longer, and a slower server still stops it |

## Decision

- In CI, the script mounts the temp copy of the app in the container at the same path. Then it runs the script `test` of the app. The build and the type check run on the runner.
- The image has a version tag and a digest. The version is the Playwright version of the fixture apps, and `scripts/fixture-browser.test.mjs` fails when they differ.
- The tests in Chromium, and each test on a machine of a person, use no container.

## Consequences

- An update of Playwright in the fixture apps also needs the new tag and digest in `scripts/fixture-browser.mjs`.
- The Node version of the tests in WebKit is the one of the image. For Playwright 1.66.1 it is 26.15.1, the same major version as `.nvmrc`.
- A slow registry of Microsoft can still delay the job. No CI run measured this download before the decision.
- The image also holds Chromium and Firefox. No smaller image of Playwright has WebKit only.
- The nightly run and `release.yml` still install the packages of Chromium with apt: 12 packages, 22 MB.

Back to the [index of the records](README.md).
