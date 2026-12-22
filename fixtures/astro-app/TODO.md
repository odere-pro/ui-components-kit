---
description: "The open items of the fixture Astro app."
tags: [fixtures, todo]
timestamp: 2026-12-21T17:00:00Z
---

# TODO: astro-app

**Bottom line:** 2 open items. Remove an item when it is done.

| Item | Why it is open | Who decides |
|---|---|---|
| Run `make pkg fixture-changed` in the `packages` job of `ci.yml` | The release stream may not edit `ci.yml`, so a pull request does not run the fixture check. `make check`, `pre-push` and the nightly `make check-all` run it | The owner |
| Pin the dependencies of Astro in the fixture | The app has no lock file, because the tarballs change on each build. A new version of a dependency of Astro can change the result | The owner |
