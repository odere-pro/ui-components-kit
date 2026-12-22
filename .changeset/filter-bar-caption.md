---
'@odere-pro/core': minor
'@odere-pro/astro': minor
---

The FilterBar count names its table: the behaviour `filters` writes the caption of the table in place of `{caption}`.

Breaking change: the `count` text must hold `{caption}`. A `count` text without it now fails the build.
